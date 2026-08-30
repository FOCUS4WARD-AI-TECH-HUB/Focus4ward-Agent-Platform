import {
  CanActivate,
  ExecutionContext,
  Injectable,
  ServiceUnavailableException,
  SetMetadata,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { timingSafeEqual } from 'node:crypto';
import type { Request } from 'express';

export const CONSOLE_PERMISSIONS = [
  'operations:read',
  'runs:read',
  'runs:read:sensitive',
  'approvals:read',
  'approvals:write',
] as const;

export type ConsolePermission = (typeof CONSOLE_PERMISSIONS)[number];

export interface AuthenticatedPrincipal {
  authType: 'service' | 'oidc';
  subject: string;
  permissions: ReadonlySet<string>;
  roles: readonly string[];
}

export type AuthenticatedRequest = Request & {
  principal: AuthenticatedPrincipal;
};

const REQUIRED_PERMISSIONS = 'focus4ward:required-permissions';

export const RequirePermissions = (...permissions: ConsolePermission[]) =>
  SetMetadata(REQUIRED_PERMISSIONS, permissions);

@Injectable()
export class OidcTokenVerifier {
  private jwks?: import('jose').JWTVerifyGetKey;
  private jwksIssuer?: string;

  async verify(token: string): Promise<AuthenticatedPrincipal> {
    const issuer = configuredIssuer();
    const audience = process.env.AUTH0_AUDIENCE?.trim();
    if (!issuer || !audience) {
      throw new ServiceUnavailableException(
        'Console OIDC authentication is not configured',
      );
    }

    const { createRemoteJWKSet, jwtVerify } = await import('jose');
    if (!this.jwks || this.jwksIssuer !== issuer) {
      this.jwks = createRemoteJWKSet(new URL('.well-known/jwks.json', issuer));
      this.jwksIssuer = issuer;
    }
    const { payload } = await jwtVerify(token, this.jwks, {
      issuer,
      audience,
      algorithms: ['RS256'],
      clockTolerance: 5,
    });

    if (!payload.sub) {
      throw new UnauthorizedException('Access token subject is missing');
    }

    const permissions = Array.isArray(payload.permissions)
      ? payload.permissions.filter(
          (permission): permission is string => typeof permission === 'string',
        )
      : [];
    const roleClaim =
      process.env.AUTH0_ROLES_CLAIM?.trim() || 'https://focus4ward.ai/roles';
    const rolesValue = payload[roleClaim];
    const roles = Array.isArray(rolesValue)
      ? rolesValue.filter((role): role is string => typeof role === 'string')
      : [];

    return {
      authType: 'oidc',
      subject: payload.sub,
      permissions: new Set(permissions),
      roles,
    };
  }
}

@Injectable()
export class OperationalAccessGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly oidc: OidcTokenVerifier,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const token = bearerToken(request);
    if (!token) {
      throw new UnauthorizedException();
    }

    const internalToken = process.env.INTERNAL_API_TOKEN;
    let principal: AuthenticatedPrincipal;
    if (internalToken && tokensMatch(token, internalToken)) {
      principal = {
        authType: 'service',
        subject: 'internal-service',
        permissions: new Set(CONSOLE_PERMISSIONS),
        roles: ['service'],
      };
    } else {
      try {
        principal = await this.oidc.verify(token);
      } catch (error) {
        if (error instanceof ServiceUnavailableException) {
          throw error;
        }
        throw new UnauthorizedException('Access token is invalid');
      }
    }

    const required =
      this.reflector.getAllAndOverride<ConsolePermission[]>(
        REQUIRED_PERMISSIONS,
        [context.getHandler(), context.getClass()],
      ) ?? [];
    if (
      !required.every((permission) => principal.permissions.has(permission))
    ) {
      return false;
    }

    request.principal = principal;
    return true;
  }
}

function configuredIssuer(): string | undefined {
  const value = process.env.AUTH0_ISSUER_BASE_URL?.trim();
  if (!value) return undefined;
  return value.endsWith('/') ? value : `${value}/`;
}

function bearerToken(request: Request): string | undefined {
  const authorization = request.header('authorization');
  return authorization?.startsWith('Bearer ')
    ? authorization.slice('Bearer '.length)
    : undefined;
}

function tokensMatch(supplied: string, expected: string): boolean {
  const suppliedBuffer = Buffer.from(supplied);
  const expectedBuffer = Buffer.from(expected);
  return (
    suppliedBuffer.length === expectedBuffer.length &&
    timingSafeEqual(suppliedBuffer, expectedBuffer)
  );
}
