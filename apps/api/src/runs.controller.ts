import {
  BadRequestException,
  Controller,
  Get,
  NotFoundException,
  Param,
  ParseUUIDPipe,
  Query,
  UseGuards,
} from '@nestjs/common';
import { RunListQuerySchema } from '@f4w/contracts';
import {
  InvalidRunCursorError,
  RunQueryService,
  WorkflowRunNotFoundError,
} from '@f4w/runtime';
import { InternalServiceGuard } from './internal-service.guard';

@Controller('v1/runs')
@UseGuards(InternalServiceGuard)
export class RunsController {
  constructor(private readonly runs: RunQueryService) {}

  @Get()
  async list(@Query() query: unknown) {
    const parsed = RunListQuerySchema.safeParse(query);
    if (!parsed.success) {
      throw new BadRequestException({
        message: 'Invalid run query',
        issues: parsed.error.issues,
      });
    }

    try {
      return await this.runs.list(parsed.data);
    } catch (error) {
      if (error instanceof InvalidRunCursorError) {
        throw new BadRequestException(error.message);
      }
      throw error;
    }
  }

  @Get(':runId')
  async get(@Param('runId', new ParseUUIDPipe()) runId: string) {
    try {
      return await this.runs.get(runId);
    } catch (error) {
      if (error instanceof WorkflowRunNotFoundError) {
        throw new NotFoundException(error.message);
      }
      throw error;
    }
  }
}
