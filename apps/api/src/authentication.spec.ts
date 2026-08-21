import { createServer, type Server } from 'node:http';
import { OidcTokenVerifier } from './authentication';

describe('OidcTokenVerifier', () => {
  let server: Server;
  let issuer: string;
  let privateKey: CryptoKey;

  beforeAll(async () => {
    const { exportJWK, generateKeyPair } = await import('jose');
    const keys = await generateKeyPair('RS256');
    privateKey = keys.privateKey;
    const publicJwk = await exportJWK(keys.publicKey);
    Object.assign(publicJwk, { kid: 'test-key', alg: 'RS256', use: 'sig' });

    server = createServer((request, response) => {
      if (request.url === '/.well-known/jwks.json') {
        response.setHeader('content-type', 'application/json');
        response.end(JSON.stringify({ keys: [publicJwk] }));
        return;
      }
      response.statusCode = 404;
      response.end();
    });
    await new Promise<void>((resolve) =>
      server.listen(0, '127.0.0.1', resolve),
    );
    const address = server.address();
    if (!address || typeof address === 'string') throw new Error('No address');
    issuer = `http://127.0.0.1:${address.port}/`;
    process.env.AUTH0_ISSUER_BASE_URL = issuer;
    process.env.AUTH0_AUDIENCE = 'https://api.focus4ward.test';
  });

  async function token(
    overrides: {
      issuer?: string;
      audience?: string;
      expiresAt?: string;
    } = {},
  ) {
    const { SignJWT } = await import('jose');
    return new SignJWT({
      permissions: ['runs:read'],
      'https://focus4ward.ai/roles': ['read-only'],
    })
      .setProtectedHeader({ alg: 'RS256', kid: 'test-key' })
      .setSubject('auth0|test-reader')
      .setIssuer(overrides.issuer ?? issuer)
      .setAudience(overrides.audience ?? 'https://api.focus4ward.test')
      .setIssuedAt()
      .setExpirationTime(overrides.expiresAt ?? '5m')
      .sign(privateKey);
  }

  it('validates issuer, audience, expiry, permissions, and roles', async () => {
    const principal = await new OidcTokenVerifier().verify(await token());
    expect(principal.subject).toBe('auth0|test-reader');
    expect(principal.permissions.has('runs:read')).toBe(true);
    expect(principal.roles).toEqual(['read-only']);
  });

  it.each([
    ['issuer', { issuer: 'https://wrong-issuer.example/' }],
    ['audience', { audience: 'https://wrong-audience.example' }],
    ['expiry', { expiresAt: '-10s' }],
  ])('rejects a token with an invalid %s', async (_name, overrides) => {
    await expect(
      new OidcTokenVerifier().verify(await token(overrides)),
    ).rejects.toBeDefined();
  });

  afterAll(async () => {
    await new Promise<void>((resolve, reject) =>
      server.close((error) => (error ? reject(error) : resolve())),
    );
    delete process.env.AUTH0_ISSUER_BASE_URL;
    delete process.env.AUTH0_AUDIENCE;
  });
});
