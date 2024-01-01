import { Module } from '@nestjs/common';
import { EvaluationsService } from './services/evaluations.service';
import { PrismaService } from '@database/prisma.service';
import { EvaluationsRepository } from './repository/evaluations.repository';
import { EvaluationsController } from './controller/evaluations.controller';
import { ItemCompetencesRepository } from '@modules/item-competences/repository/item-competences.repository';
import { EvaluationItemCompetencesRepository } from '@modules/evaluation-item-competences/repository/evaluation-item-competences.repository';
import { UsersRepository } from '@modules/users/repository/users.repository';
import { CompetencesRepository } from '@modules/competences/repository/competences.repository';

@Module({
  controllers: [EvaluationsController],
  providers: [
    EvaluationsService,
    EvaluationsRepository,
    ItemCompetencesRepository,
    EvaluationItemCompetencesRepository,
    UsersRepository,
    CompetencesRepository,
    PrismaService,
  ],
  exports: [EvaluationsService],
})
export class EvaluationsModule {}
