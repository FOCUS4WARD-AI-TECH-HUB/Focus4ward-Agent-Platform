import {
  BadRequestException,
  Controller,
  Get,
  NotFoundException,
  Param,
  ParseUUIDPipe,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import {
  RunDetailResponseSchema,
  RunListQuerySchema,
  RunListResponseSchema,
} from '@f4w/contracts';
import {
  InvalidRunCursorError,
  RunQueryService,
  WorkflowRunNotFoundError,
} from '@f4w/runtime';
import {
  type AuthenticatedRequest,
  OperationalAccessGuard,
  RequirePermissions,
} from './authentication';

@Controller('v1/runs')
@UseGuards(OperationalAccessGuard)
export class RunsController {
  constructor(private readonly runs: RunQueryService) {}

  @Get()
  @RequirePermissions('runs:read')
  async list(@Query() query: unknown) {
    const parsed = RunListQuerySchema.safeParse(query);
    if (!parsed.success) {
      throw new BadRequestException({
        message: 'Invalid run query',
        issues: parsed.error.issues,
      });
    }

    try {
      return RunListResponseSchema.parse(await this.runs.list(parsed.data));
    } catch (error) {
      if (error instanceof InvalidRunCursorError) {
        throw new BadRequestException(error.message);
      }
      throw error;
    }
  }

  @Get(':runId')
  @RequirePermissions('runs:read')
  async get(
    @Param('runId', new ParseUUIDPipe()) runId: string,
    @Req() request: AuthenticatedRequest,
  ) {
    try {
      const includeSensitive = request.principal.permissions.has(
        'runs:read:sensitive',
      );
      return RunDetailResponseSchema.parse(
        await this.runs.get(runId, includeSensitive),
      );
    } catch (error) {
      if (error instanceof WorkflowRunNotFoundError) {
        throw new NotFoundException(error.message);
      }
      throw error;
    }
  }
}
