import { Module } from '@nestjs/common';
import { EvaluationCyclesService } from './evaluation-cycles.service';
import { EvaluationCyclesController } from './evaluation-cycles.controller';
import { PrismaService } from '../prisma.service';
import { APP_GUARD } from '@nestjs/core';
import { PermissionGuard } from '../auth/guards/permission.guard';

@Module({
  controllers: [EvaluationCyclesController],
  providers: [
    EvaluationCyclesService,
    PrismaService,
    { provide: APP_GUARD, useClass: PermissionGuard },
  ],
})
export class EvaluationCyclesModule {}
