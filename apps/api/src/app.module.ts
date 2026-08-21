import { Module } from '@nestjs/common';
import { db } from '@f4w/db';
import { EventInboxService, RunQueryService } from '@f4w/runtime';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseLifecycle } from './database.lifecycle';
import { EventsController } from './events.controller';
import { HealthController } from './health.controller';
import { InternalServiceGuard } from './internal-service.guard';
import { RunsController } from './runs.controller';

@Module({
  imports: [],
  controllers: [
    AppController,
    EventsController,
    HealthController,
    RunsController,
  ],
  providers: [
    AppService,
    DatabaseLifecycle,
    InternalServiceGuard,
    {
      provide: EventInboxService,
      useFactory: () => new EventInboxService(db),
    },
    {
      provide: RunQueryService,
      useFactory: () => new RunQueryService(db),
    },
  ],
})
export class AppModule {}
