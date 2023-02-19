import { Module } from '@nestjs/common';
import { EvaluationItemCompetencesService } from './evaluation-item-competences.service';
import { EvaluationItemCompetencesController } from './evaluation-item-competences.controller';
import { PrismaService } from '../prisma.service';
import { ScoreService } from '../score/score.service';
import { ItemCompetencesService } from '../item-competences/item-competences.service';
import { EvaluationTypesService } from '../evaluation-types/evaluation-types.service';

@Module({
  controllers: [EvaluationItemCompetencesController],
  providers: [
    EvaluationItemCompetencesService,
    PrismaService,
    ScoreService,
    ItemCompetencesService,
    EvaluationTypesService,
  ],
})
export class EvaluationItemCompetencesModule {}
