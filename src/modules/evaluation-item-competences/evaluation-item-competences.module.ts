import { Module } from '@nestjs/common';
import { EvaluationItemCompetencesService } from './services/evaluation-item-competences.service';
import { EvaluationItemCompetencesController } from './controller/evaluation-item-competences.controller';
import { PrismaService } from '@database/prisma.service';
import { EvaluationItemCompetencesRepository } from './repository/evaluation-item-competences.repository';
import { EvaluationsRepository } from '@modules/evaluations/repository/evaluations.repository';
import { EvaluationTypesRepository } from '@modules/evaluation-types/repository/evaluation-type.repository';
import { ScoreService } from '@modules/score/score.service';
import { ItemCompetencesRepository } from '@modules/item-competences/repository/item-competences.repository';
import { UsersRepository } from '@modules/users/repository/users.repository';
import { CompetencesRepository } from '@modules/competences/repository/competences.repository';
import { EvaluationsService } from '@modules/evaluations/services/evaluations.service';

@Module({
  controllers: [EvaluationItemCompetencesController],
  providers: [
    EvaluationItemCompetencesService,
    EvaluationItemCompetencesRepository,
    EvaluationsService,
    ItemCompetencesRepository,
    EvaluationItemCompetencesRepository,
    UsersRepository,
    CompetencesRepository,
    EvaluationsRepository,
    EvaluationTypesRepository,
    ScoreService,
    PrismaService,
  ],
  exports: [EvaluationItemCompetencesService],
})
export class EvaluationItemCompetencesModule {}
