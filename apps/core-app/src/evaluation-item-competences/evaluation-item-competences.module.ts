import { Module } from '@nestjs/common';
import { EvaluationItemCompetencesService } from './evaluation-item-competences.service';
import { EvaluationItemCompetencesController } from './evaluation-item-competences.controller';
import { PrismaService } from '../prisma.service';
import { ScoreService } from '../score/score.service';
import { ItemCompetencesService } from '../item-competences/item-competences.service';

@Module({
  controllers: [EvaluationItemCompetencesController],
  providers: [
    EvaluationItemCompetencesService,
    PrismaService,
    ScoreService,
    ItemCompetencesService,
  ],
})
export class EvaluationItemCompetencesModule {}
