import { Controller, Get, UseGuards } from '@nestjs/common';
import { AgentCatalogResponseSchema } from '@f4w/contracts';
import { RunQueryService } from '@f4w/runtime';
import { OperationalAccessGuard, RequirePermissions } from './authentication';

@Controller('v1/agents')
@UseGuards(OperationalAccessGuard)
export class AgentsController {
  constructor(private readonly runs: RunQueryService) {}

  @Get()
  @RequirePermissions('operations:read')
  async list() {
    return AgentCatalogResponseSchema.parse(await this.runs.listAgentCatalog());
  }
}
