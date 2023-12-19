import { Module } from '@nestjs/common';
import { EvaluationCyclesService } from './services/evaluation-cycles.service';
import { EvaluationCyclesController } from './controller/evaluation-cycles.controller';
import { PrismaService } from '@database/prisma.service';
import { APP_GUARD } from '@nestjs/core';
import { PermissionGuard } from '../../auth/guards/permission.guard';
import { EvaluationCyclesRepository } from './repository/evaluation-cycle.repository';

@Module({
  controllers: [EvaluationCyclesController],
  providers: [
    EvaluationCyclesService,
    PrismaService,
    EvaluationCyclesRepository,
    { provide: APP_GUARD, useClass: PermissionGuard },
  ],
})
export class EvaluationCyclesModule {}
