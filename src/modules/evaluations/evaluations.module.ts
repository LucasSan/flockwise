import { Module } from '@nestjs/common';
import { EvaluationsService } from './services/evaluations.service';
import { PrismaService } from '@database/prisma.service';
import { EvaluationsRepository } from './repository/evaluations.repository';
import { EvaluationsController } from './controller/evaluations.controller';
import { ItemCompetencesRepository } from '@modules/item-competences/repository/item-competences.repository';
import { UsersRepository } from '@modules/users/repository/users.repository';
import { CompetencesRepository } from '@modules/competences/repository/competences.repository';
import { EvaluationItemCompetencesService } from '@modules/evaluation-item-competences/services/evaluation-item-competences.service';
import { EvaluationItemCompetencesRepository } from '@modules/evaluation-item-competences/repository/evaluation-item-competences.repository';
import { EvaluationTypesRepository } from '@modules/evaluation-types/repository/evaluation-type.repository';
import { ScoreModule } from '@modules/score/score.module';
import { RolesCompetenceRepository } from '@modules/roles-competence/repository/roles-competence.repository';
import { MailerService } from '@modules/mailer/services/mailer.service';
import { UserPairRepository } from '@modules/user-pair/repository/user-pair.repository';
import { UserLeaderRepository } from '@modules/user-leader/repository/user-leader.repository';
import { UserNotificationRepository } from '@modules/user-notification/repository/user-notification.repository';
import { MessageTemplateRepository } from '@modules/message-template/repository/message-template.repository';
import { MessageTemplateOrganizationRepository } from '@modules/message-template-organization/repository/message-template-organization.repository';
import { EvaluationCreatedListener } from './listeners/evaluation-created.listener';

@Module({
  imports: [ScoreModule],
  controllers: [EvaluationsController],
  providers: [
    EvaluationsService,
    EvaluationsRepository,
    CompetencesRepository,
    ItemCompetencesRepository,
    UsersRepository,
    EvaluationItemCompetencesService,
    EvaluationItemCompetencesRepository,
    EvaluationTypesRepository,
    RolesCompetenceRepository,
    PrismaService,
    MailerService,
    UserPairRepository,
    UserLeaderRepository,
    UserNotificationRepository,
    MessageTemplateRepository,
    MessageTemplateOrganizationRepository,
    EvaluationCreatedListener,
  ],
  exports: [EvaluationsService],
})
export class EvaluationsModule {}
