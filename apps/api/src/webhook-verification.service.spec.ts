import { createHmac } from 'node:crypto';
import { WebhookVerificationService } from './webhook-verification.service';

describe('WebhookVerificationService', () => {
  const rawBody = Buffer.from('{"event":"lead"}');
  const timestamp = String(Date.now());
  const signature = createHmac('sha256', 'test-secret')
    .update(`${timestamp}.`)
    .update(rawBody)
    .digest('hex');

  beforeEach(() => {
    process.env.WEBHOOK_SIGNING_SECRETS = JSON.stringify({
      crm: 'test-secret',
    });
  });
  afterEach(() => {
    delete process.env.WEBHOOK_SIGNING_SECRETS;
  });

  it('accepts a current HMAC signature', () => {
    expect(() =>
      new WebhookVerificationService().verify({
        source: 'crm',
        rawBody,
        timestamp,
        signature,
      }),
    ).not.toThrow();
  });

  it('rejects a signature that does not authenticate the raw payload', () => {
    expect(() =>
      new WebhookVerificationService().verify({
        source: 'crm',
        rawBody,
        timestamp,
        signature: 'a'.repeat(64),
      }),
    ).toThrow('Webhook signature is invalid');
  });
});
