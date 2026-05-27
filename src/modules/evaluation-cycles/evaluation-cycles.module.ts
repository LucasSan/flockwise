import { Module } from '@nestjs/common';
import { EvaluationCyclesService } from './services/evaluation-cycles.service';
import { EvaluationCyclesController } from './controller/evaluation-cycles.controller';
import { PrismaService } from '@database/prisma.service';
import { EvaluationCyclesRepository } from './repository/evaluation-cycle.repository';

@Module({
  controllers: [EvaluationCyclesController],
  providers: [
    EvaluationCyclesService,
    PrismaService,
    EvaluationCyclesRepository,
  ],
})
export class EvaluationCyclesModule {}
