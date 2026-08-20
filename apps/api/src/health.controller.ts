import { Controller, Get } from '@nestjs/common';
import { prisma } from '@f4w/db';

@Controller('v1/health')
export class HealthController {
  @Get('db')
  async checkDb() {
    const result = await prisma.$queryRaw`SELECT 1 as ok`;
    return { status: 'ok', db: result };
  }
}
