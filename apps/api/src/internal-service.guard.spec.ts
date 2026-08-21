import {
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import type { ExecutionContext } from '@nestjs/common';
import { InternalServiceGuard } from './internal-service.guard';

function contextWithAuthorization(authorization?: string): ExecutionContext {
  return {
    switchToHttp: () => ({
      getRequest: () => ({
        header: (name: string) =>
          name === 'authorization' ? authorization : undefined,
      }),
    }),
  } as ExecutionContext;
}

describe('InternalServiceGuard', () => {
  const originalToken = process.env.INTERNAL_API_TOKEN;

  afterEach(() => {
    if (originalToken === undefined) {
      delete process.env.INTERNAL_API_TOKEN;
    } else {
      process.env.INTERNAL_API_TOKEN = originalToken;
    }
  });

  it('fails closed when authentication is not configured', () => {
    delete process.env.INTERNAL_API_TOKEN;
    expect(() =>
      new InternalServiceGuard().canActivate(contextWithAuthorization()),
    ).toThrow(ServiceUnavailableException);
  });

  it('rejects a wrong token', () => {
    process.env.INTERNAL_API_TOKEN = 'correct-token';
    expect(() =>
      new InternalServiceGuard().canActivate(
        contextWithAuthorization('Bearer wrong-token'),
      ),
    ).toThrow(UnauthorizedException);
  });

  it('accepts the configured token', () => {
    process.env.INTERNAL_API_TOKEN = 'correct-token';
    expect(
      new InternalServiceGuard().canActivate(
        contextWithAuthorization('Bearer correct-token'),
      ),
    ).toBe(true);
  });
});
