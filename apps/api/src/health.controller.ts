import { Controller, Get } from '@nestjs/common';
import { db } from '@f4w/db';
import { sql } from 'drizzle-orm';

@Controller('v1/health')
export class HealthController {
  @Get('live')
  checkLive() {
    return { status: 'ok' };
  }

  @Get('ready')
  async checkReady() {
    return this.checkDb();
  }

  @Get('db')
  async checkDb() {
    const result = await db.execute(sql`SELECT 1 AS ok`);
    return { status: 'ok', db: result.rows };
  }
}
