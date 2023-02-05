import { Module } from '@nestjs/common';
import { EvaluationCyclesService } from './evaluation-cycles.service';
import { EvaluationCyclesController } from './evaluation-cycles.controller';
import { PrismaService } from '../prisma.service';

@Module({
  controllers: [EvaluationCyclesController],
  providers: [EvaluationCyclesService, PrismaService],
})
export class EvaluationCyclesModule {}
