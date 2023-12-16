import { Module } from '@nestjs/common';
import { EvaluationsService } from './evaluations.service';
import { EvaluationsController } from './EvaluationsController';
import { PrismaService } from '../prisma.service';
import { UsersService } from '../users/users.service';
import { CompetencesService } from '../competences/services/competences.service';
import { ItemCompetencesService } from '../item-competences/item-competences.service';
import { EvaluationItemCompetencesService } from '../evaluation-item-competences/evaluation-item-competences.service';
import { ScoreService } from '../score/score.service';
import { EvaluationTypesService } from '../evaluation-types/evaluation-types.service';
import { CompetencesRepository } from '../competences/repository/competences.repository';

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
  ],
})
export class EvaluationsModule {}
