import { Module } from '@nestjs/common';
import { EvaluationItemCompetencesService } from './services/evaluation-item-competences.service';
import { EvaluationItemCompetencesController } from './controller/evaluation-item-competences.controller';
import { PrismaService } from '../prisma.service';
import { ScoreService } from '../score/score.service';
import { ItemCompetencesService } from '../item-competences/services/item-competences.service';
import { EvaluationTypesService } from '../evaluation-types/services/evaluation-types.service';
import { EvaluationItemCompetencesRepository } from './repository/evaluation-item-competences.repository';

@Module({
  controllers: [EvaluationItemCompetencesController],
  providers: [
    EvaluationItemCompetencesService,
    PrismaService,
    ScoreService,
    ItemCompetencesService,
    EvaluationTypesService,
    EvaluationItemCompetencesRepository,
  ],
})
export class EvaluationItemCompetencesModule {}
