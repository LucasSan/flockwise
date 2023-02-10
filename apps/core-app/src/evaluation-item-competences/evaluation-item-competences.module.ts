import { Module } from '@nestjs/common';
import { EvaluationItemCompetencesService } from './evaluation-item-competences.service';
import { EvaluationItemCompetencesController } from './evaluation-item-competences.controller';
import { PrismaService } from '../prisma.service';

@Module({
  controllers: [EvaluationItemCompetencesController],
  providers: [EvaluationItemCompetencesService, PrismaService],
})
export class EvaluationItemCompetencesModule {}
