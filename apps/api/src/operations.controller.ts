import {
  BadRequestException,
  Controller,
  Get,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  OperationsOverviewQuerySchema,
  OperationsOverviewResponseSchema,
} from '@f4w/contracts';
import { RunQueryService } from '@f4w/runtime';
import { OperationalAccessGuard, RequirePermissions } from './authentication';

@Controller('v1/operations')
@UseGuards(OperationalAccessGuard)
export class OperationsController {
  constructor(private readonly runs: RunQueryService) {}

  @Get('overview')
  @RequirePermissions('operations:read')
  async overview(@Query() query: unknown) {
    const parsed = OperationsOverviewQuerySchema.safeParse(query);
    if (!parsed.success) {
      throw new BadRequestException({
        message: 'Invalid operations overview query',
        issues: parsed.error.issues,
      });
    }

    return OperationsOverviewResponseSchema.parse(
      await this.runs.overview(parsed.data.window),
    );
  }
}
