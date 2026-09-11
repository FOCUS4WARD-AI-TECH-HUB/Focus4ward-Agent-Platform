import { Module } from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';
import { db } from '@f4w/db';
import { EventInboxService, RunQueryService } from '@f4w/runtime';
import {
  ApprovalRequestService,
  ApprovalWorkflowService,
} from '@f4w/approval-service';
import { AppController } from './app.controller';
import { ApiExceptionFilter } from './api-exception.filter';
import { OidcTokenVerifier, OperationalAccessGuard } from './authentication';
import { AppService } from './app.service';
import { AgentsController } from './agents.controller';
import { DatabaseLifecycle } from './database.lifecycle';
import { EventsController } from './events.controller';
import { HealthController } from './health.controller';
import { InternalServiceGuard } from './internal-service.guard';
import { OperationsController } from './operations.controller';
import { RunsController } from './runs.controller';
import { ApprovalsController } from './approvals.controller';
import { WebhooksController } from './webhooks.controller';
import { ConnectionsController } from './connections.controller';
import { WebhookVerificationService } from './webhook-verification.service';

@Module({
  imports: [],
  controllers: [
    AppController,
    EventsController,
    HealthController,
    OperationsController,
    RunsController,
    AgentsController,
    ApprovalsController,
    WebhooksController,
    ConnectionsController,
  ],
  providers: [
    AppService,
    DatabaseLifecycle,
    InternalServiceGuard,
    WebhookVerificationService,
    OidcTokenVerifier,
    OperationalAccessGuard,
    {
      provide: APP_FILTER,
      useClass: ApiExceptionFilter,
    },
    {
      provide: EventInboxService,
      useFactory: () => new EventInboxService(db),
    },
    {
      provide: RunQueryService,
      useFactory: () => new RunQueryService(db),
    },
    {
      provide: ApprovalRequestService,
      useFactory: () => new ApprovalRequestService(db),
    },
    {
      provide: ApprovalWorkflowService,
      useFactory: () => new ApprovalWorkflowService(db),
    },
  ],
})
export class AppModule {}
