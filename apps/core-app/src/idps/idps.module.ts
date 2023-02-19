import { Module } from '@nestjs/common';
import { IdpsService } from './idps.service';
import { IdpsController } from './idps.controller';
import { PrismaService } from '../prisma.service';

@Module({
  controllers: [IdpsController],
  providers: [IdpsService, PrismaService],
})
export class IdpsModule {}
