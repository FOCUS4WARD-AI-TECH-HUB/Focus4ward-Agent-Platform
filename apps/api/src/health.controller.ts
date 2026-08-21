import { Controller, Get } from '@nestjs/common';
import { db } from '@f4w/db';
import { sql } from 'drizzle-orm';

@Controller('v1/health')
export class HealthController {
  @Get('db')
  async checkDb() {
    const result = await db.execute(sql`SELECT 1 AS ok`);
    return { status: 'ok', db: result.rows };
  }
}
