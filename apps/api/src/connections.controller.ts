import {
  Controller,
  Get,
  Param,
  ServiceUnavailableException,
  UseGuards,
} from '@nestjs/common';
import { OperationalAccessGuard, RequirePermissions } from './authentication';

const PROVIDERS = {
  'google-drive': {
    clientId: 'GOOGLE_DRIVE_OAUTH_CLIENT_ID',
    clientSecret: 'GOOGLE_DRIVE_OAUTH_CLIENT_SECRET',
    redirectUri: 'GOOGLE_DRIVE_OAUTH_REDIRECT_URI',
    authorizeUrl: 'https://accounts.google.com/o/oauth2/v2/auth',
    scope: 'https://www.googleapis.com/auth/drive.readonly',
  },
  zoom: {
    clientId: 'ZOOM_OAUTH_CLIENT_ID',
    clientSecret: 'ZOOM_OAUTH_CLIENT_SECRET',
    redirectUri: 'ZOOM_OAUTH_REDIRECT_URI',
    authorizeUrl: 'https://zoom.us/oauth/authorize',
    scope: 'recording:read',
  },
} as const;

@Controller('v1/connections')
@UseGuards(OperationalAccessGuard)
export class ConnectionsController {
  @Get(':provider/authorize')
  @RequirePermissions('operations:read')
  authorize(@Param('provider') provider: string) {
    const config = PROVIDERS[provider as keyof typeof PROVIDERS];
    if (!config)
      throw new ServiceUnavailableException('Unsupported connector provider');
    const clientId = process.env[config.clientId];
    const clientSecret = process.env[config.clientSecret];
    const redirectUri = process.env[config.redirectUri];
    if (!clientId || !clientSecret || !redirectUri) {
      throw new ServiceUnavailableException(
        `${provider} OAuth is not configured. Set ${config.clientId}, ${config.clientSecret}, and ${config.redirectUri} before connecting.`,
      );
    }
    const target = new URL(config.authorizeUrl);
    target.searchParams.set('response_type', 'code');
    target.searchParams.set('client_id', clientId);
    target.searchParams.set('redirect_uri', redirectUri);
    target.searchParams.set('scope', config.scope);
    target.searchParams.set('state', crypto.randomUUID());
    if (provider === 'google-drive') {
      target.searchParams.set('access_type', 'offline');
      target.searchParams.set('prompt', 'consent');
    }
    return { authorizationUrl: target.toString() };
  }
}
