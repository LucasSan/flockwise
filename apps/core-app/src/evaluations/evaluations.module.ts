import { Module } from '@nestjs/common';
import { EvaluationsService } from './services/evaluations.service';
import { PrismaService } from '../prisma.service';
import { UsersService } from '../users/users.service';
import { CompetencesService } from '../competences/services/competences.service';
import { ItemCompetencesService } from '../item-competences/services/item-competences.service';
import { EvaluationItemCompetencesService } from '../evaluation-item-competences/services/evaluation-item-competences.service';
import { ScoreService } from '../score/score.service';
import { EvaluationTypesService } from '../evaluation-types/services/evaluation-types.service';
import { CompetencesRepository } from '../competences/repository/competences.repository';
import { EvaluationsRepository } from './repository/evaluations.repository';
import { EvaluationsController } from './controller/evaluations.controller';

@Module({
  controllers: [EvaluationsController],
  providers: [
    EvaluationsService,
    PrismaService,
    UsersService,
    CompetencesService,
    ItemCompetencesService,
    EvaluationItemCompetencesService,
    ScoreService,
    EvaluationTypesService,
    CompetencesRepository,
    EvaluationsRepository,
  ],
})
export class EvaluationsModule {}
