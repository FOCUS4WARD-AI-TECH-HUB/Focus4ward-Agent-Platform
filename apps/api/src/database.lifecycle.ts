import { Injectable, OnApplicationShutdown } from '@nestjs/common';
import { closeDatabase } from '@f4w/db';

@Injectable()
export class DatabaseLifecycle implements OnApplicationShutdown {
  async onApplicationShutdown(): Promise<void> {
    await closeDatabase();
  }
}
