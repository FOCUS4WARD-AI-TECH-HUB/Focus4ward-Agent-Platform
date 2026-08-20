import { Module } from '@nestjs/common';
import { db } from '@f4w/db';
import { EventInboxService } from '@f4w/runtime';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseLifecycle } from './database.lifecycle';
import { EventsController } from './events.controller';
import { HealthController } from './health.controller';
import { InternalServiceGuard } from './internal-service.guard';

@Module({
  imports: [],
  controllers: [AppController, EventsController, HealthController],
  providers: [
    AppService,
    DatabaseLifecycle,
    InternalServiceGuard,
    {
      provide: EventInboxService,
      useFactory: () => new EventInboxService(db),
    },
  ],
})
export class AppModule {}
