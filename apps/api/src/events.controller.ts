import {
  BadRequestException,
  Body,
  Controller,
  ConflictException,
  HttpCode,
  Post,
  UseGuards,
} from '@nestjs/common';
import { CanonicalEventSchema } from '@f4w/contracts';
import { EventConflictError, EventInboxService } from '@f4w/runtime';
import { InternalServiceGuard } from './internal-service.guard';

@Controller('v1/events')
@UseGuards(InternalServiceGuard)
export class EventsController {
  constructor(private readonly eventInbox: EventInboxService) {}

  @Post()
  @HttpCode(202)
  async accept(@Body() body: unknown) {
    const parsed = CanonicalEventSchema.safeParse(body);
    if (!parsed.success) {
      throw new BadRequestException({
        message: 'Invalid canonical event',
        issues: parsed.error.issues,
      });
    }

    try {
      return await this.eventInbox.accept(parsed.data);
    } catch (error) {
      if (error instanceof EventConflictError) {
        throw new ConflictException(error.message);
      }
      throw error;
    }
  }
}
