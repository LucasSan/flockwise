import { Module } from '@nestjs/common';
import { DevelopmentPlanService } from './services/development-plan.service';
import { DevelopmentPlanController } from './controller/development-plan.controller';
import { PrismaService } from '@database/prisma.service';
import { DevelopmentPlanRepository } from './repository/development-plan.repository';

@Module({
  controllers: [DevelopmentPlanController],
  providers: [DevelopmentPlanService, PrismaService, DevelopmentPlanRepository],
})
export class DevelopmentPlanModule {}
