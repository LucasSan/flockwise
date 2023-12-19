import { Module } from '@nestjs/common';
import { EvaluationItemCompetencesService } from './services/evaluation-item-competences.service';
import { EvaluationItemCompetencesController } from './controller/evaluation-item-competences.controller';
import { PrismaService } from '@database/prisma.service';
import { EvaluationItemCompetencesRepository } from './repository/evaluation-item-competences.repository';
import { EvaluationsRepository } from '@modules/evaluations/repository/evaluations.repository';
import { EvaluationTypesRepository } from '@modules/evaluation-types/repository/evaluation-type.repository';
import { ScoreService } from '@modules/score/score.service';

@Module({
  controllers: [EvaluationItemCompetencesController],
  providers: [
    EvaluationItemCompetencesService,
    EvaluationItemCompetencesRepository,
    EvaluationsRepository,
    EvaluationTypesRepository,
    ScoreService,
    PrismaService,
  ],
  exports: [EvaluationItemCompetencesService],
})
export class EvaluationItemCompetencesModule {}
