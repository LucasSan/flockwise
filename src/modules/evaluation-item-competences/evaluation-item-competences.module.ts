import { Module } from '@nestjs/common';
import { EvaluationItemCompetencesService } from './services/evaluation-item-competences.service';
import { EvaluationItemCompetencesController } from './controller/evaluation-item-competences.controller';
import { PrismaService } from '@database/prisma.service';
import { EvaluationItemCompetencesRepository } from './repository/evaluation-item-competences.repository';
import { EvaluationsRepository } from '@modules/evaluations/repository/evaluations.repository';
import { ScoreModule } from '@modules/score/score.module';
import { ItemCompetencesRepository } from '@modules/item-competences/repository/item-competences.repository';
import { UsersRepository } from '@modules/users/repository/users.repository';
import { CompetencesRepository } from '@modules/competences/repository/competences.repository';
import { EvaluationTypesRepository } from '@modules/evaluation-types/repository/evaluation-type.repository';

@Module({
  imports: [ScoreModule],
  controllers: [EvaluationItemCompetencesController],
  providers: [
    UsersRepository,
    CompetencesRepository,
    ItemCompetencesRepository,
    EvaluationItemCompetencesService,
    EvaluationItemCompetencesRepository,
    EvaluationsRepository,
    EvaluationTypesRepository,
    PrismaService,
  ],
  exports: [
    EvaluationItemCompetencesService,
    EvaluationItemCompetencesRepository,
  ],
})
export class EvaluationItemCompetencesModule {}
