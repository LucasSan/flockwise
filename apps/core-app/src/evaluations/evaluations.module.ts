import { Module } from '@nestjs/common';
import { EvaluationsService } from './evaluations.service';
import { EvaluationsController } from './evaluations.controller';
import { PrismaService } from '../prisma.service';
import { UsersService } from '../users/users.service';
import { CompetencesService } from '../competences/competences.service';
import { ItemCompetencesService } from '../item-competences/item-competences.service';
import { EvaluationItemCompetencesService } from '../evaluation-item-competences/evaluation-item-competences.service';
import { ScoreService } from '../score/score.service';
import { EvaluationTypesService } from '../evaluation-types/evaluation-types.service';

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
  ],
})
export class EvaluationsModule {}
