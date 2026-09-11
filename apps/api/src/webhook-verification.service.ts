import { Injectable, UnauthorizedException } from '@nestjs/common';
import { createHmac, timingSafeEqual } from 'node:crypto';

const MAX_WEBHOOK_AGE_MS = 5 * 60 * 1000;

/** Verifies provider payloads before they are admitted into the canonical inbox. */
@Injectable()
export class WebhookVerificationService {
  verify(input: {
    source: string;
    rawBody: Buffer;
    signature?: string;
    timestamp?: string;
  }): void {
    const secret = this.secretFor(input.source);
    const timestamp = Number(input.timestamp);
    if (
      !Number.isSafeInteger(timestamp) ||
      Math.abs(Date.now() - timestamp) > MAX_WEBHOOK_AGE_MS
    ) {
      throw new UnauthorizedException(
        'Webhook timestamp is missing, invalid, or expired',
      );
    }

    const supplied = input.signature?.replace(/^sha256=/, '').toLowerCase();
    if (!supplied || !/^[a-f0-9]{64}$/.test(supplied)) {
      throw new UnauthorizedException(
        'Webhook signature is missing or malformed',
      );
    }

    const expected = createHmac('sha256', secret)
      .update(`${timestamp}.`)
      .update(input.rawBody)
      .digest('hex');
    const suppliedBuffer = Buffer.from(supplied, 'hex');
    const expectedBuffer = Buffer.from(expected, 'hex');
    if (
      suppliedBuffer.length !== expectedBuffer.length ||
      !timingSafeEqual(suppliedBuffer, expectedBuffer)
    ) {
      throw new UnauthorizedException('Webhook signature is invalid');
    }
  }

  private secretFor(source: string): string {
    let secrets: Record<string, string>;
    try {
      secrets = JSON.parse(
        process.env.WEBHOOK_SIGNING_SECRETS ?? '{}',
      ) as Record<string, string>;
    } catch {
      throw new Error('WEBHOOK_SIGNING_SECRETS must be valid JSON');
    }
    const secret = secrets[source];
    if (!secret)
      throw new UnauthorizedException(
        `Webhook source ${source} is not configured`,
      );
    return secret;
  }
}
