import {
  BadRequestException,
  Body,
  Controller,
  HttpCode,
  Param,
  Post,
  Req,
} from '@nestjs/common';
import type { Request } from 'express';
import { CanonicalEventSchema } from '@f4w/contracts';
import { EventInboxService } from '@f4w/runtime';
import { WebhookVerificationService } from './webhook-verification.service';

type RawWebhookRequest = Request & { rawBody?: Buffer };

@Controller('v1/webhooks')
export class WebhooksController {
  constructor(
    private readonly inbox: EventInboxService,
    private readonly verification: WebhookVerificationService,
  ) {}

  @Post(':source')
  @HttpCode(202)
  async accept(
    @Param('source') source: string,
    @Body() body: unknown,
    @Req() request: RawWebhookRequest,
  ) {
    if (!request.rawBody)
      throw new BadRequestException('Raw webhook body is unavailable');
    this.verification.verify({
      source,
      rawBody: request.rawBody,
      signature: request.header('x-f4w-signature'),
      timestamp: request.header('x-f4w-timestamp'),
    });
    const parsed = CanonicalEventSchema.safeParse({
      ...(body as object),
      source,
      signature_verified: true,
    });
    if (!parsed.success)
      throw new BadRequestException({
        message: 'Invalid canonical webhook event',
        issues: parsed.error.issues,
      });
    return this.inbox.accept(parsed.data);
  }
}
