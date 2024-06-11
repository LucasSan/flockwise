import { Injectable } from '@nestjs/common';
import { EvaluationDto } from '../dto/evaluation.dto';
import {
  Evaluation,
  EvaluationTypeEnum,
  MessageTemplateEnum,
  Prisma,
} from '@prisma/client';
import { EvaluationsRepository } from '../repository/evaluations.repository';
import { ItemCompetencesRepository } from '@modules/item-competences/repository/item-competences.repository';
import { UsersRepository } from '@modules/users/repository/users.repository';
import { CompetencesRepository } from '@modules/competences/repository/competences.repository';
import { EvaluationResponseDto } from '../dto/evaluationResponse.dto';
import {
  PaginatedServiceResponse,
  QueryParams,
} from '@common/interfaces/reusable';
import { EvaluationItemCompetencesService } from '@modules/evaluation-item-competences/services/evaluation-item-competences.service';
import { RolesCompetenceRepository } from '@modules/roles-competence/repository/roles-competence.repository';
import { formatEvaluation } from './mapper';
import { User } from '@modules/users/entities/user.entity';
import { MailerService } from '@modules/mailer/services/mailer.service';
import { UserLeaderRepository } from '@modules/user-leader/repository/user-leader.repository';
import { UserPairRepository } from '@modules/user-pair/repository/user-pair.repository';
import { EvaluationTypesRepository } from '@modules/evaluation-types/repository/evaluation-type.repository';
import { UserNotificationRepository } from '@modules/user-notification/repository/user-notification.repository';

@Injectable()
export class EvaluationsService {
  constructor(
    private readonly evaluationRepository: EvaluationsRepository,
    private readonly itemCompetencesRepository: ItemCompetencesRepository,
    private readonly evaluationItemCompetencesService: EvaluationItemCompetencesService,
    private readonly usersRepository: UsersRepository,
    private readonly competencesRepository: CompetencesRepository,
    private readonly rolesCompetencesRepository: RolesCompetenceRepository,
    private readonly mailerService: MailerService,
    private readonly userLeaderRepository: UserLeaderRepository,
    private readonly userPairRepository: UserPairRepository,
    private readonly evaluationTypesRepository: EvaluationTypesRepository,
    private readonly userNotificationRepository: UserNotificationRepository,
  ) {}
  async create(data: EvaluationDto, user?: User): Promise<Evaluation> {
    const evaluationType = await this.evaluationTypesRepository.findOne(
      {
        id: data.evaluationTypeId,
      },
      user,
    );

    if (evaluationType.name === EvaluationTypeEnum.PAIR) {
      const pairs = await this.userPairRepository.findAll({
        userId: data.userId,
        evaluationCycleId: null,
      });
      if (pairs.data.length > 0) {
        for (const item of pairs.data) {
          await this.userPairRepository.create({
            pairId: item.pairId,
            userId: item.userId,
            evaluationCycleId: data.evaluationCycleId,
          });
        }
      }
    }
    if (evaluationType.name === EvaluationTypeEnum.LEADER) {
      const leaders = await this.userLeaderRepository.findAll({
        userId: data.userId,
        evaluationCycleId: null,
      });
      await this.userLeaderRepository.create({
        leaderId: leaders.data[0].leaderId,
        userId: leaders.data[0].userId,
        evaluationCycleId: data.evaluationCycleId,
      });
    }

    const evaluation = await this.evaluationRepository.create(data);
    await this.userNotificationRepository.create({
      userId: data.evaluatorId,
      template: MessageTemplateEnum.NEW_EVALUATION,
      isRead: false,
    });

    const userData = await this.usersRepository.findOne({ id: data.userId });

    // Get all competences by user id.
    const competencesByRoleId = await this.rolesCompetencesRepository.findAll({
      roleId: userData.roleId,
    });

    // const competencesByUserIdData: PaginationResponse<CompetenceResponseDto> = {
    //   data: competencesByUserId.data,
    //   total: competencesByUserId.total,
    // };

    // const competencesByRoleId = await this.competencesRepository.findAll({
    //   roleId: user.roleId,
    // });

    const model = [];
    for (const competence of competencesByRoleId.data) {
      // Get all item competences by competence id.
      for (const itemCompetence of competence.rolesItemsCompetence) {
        model.push({
          evaluationId: evaluation.id,
          itemCompetenceId: itemCompetence.itemCompetence.id,
        });
      }

      // const itemCompetenceByCompetenceId =
      //   await this.itemCompetencesRepository.findAll({
      //     competenceId: competence.id,
      //   });

      // for (const itemCompetence of itemCompetenceByCompetenceId.data) {
      //   model.push({
      //     evaluationId: evaluation.id,
      //     itemCompetenceId: itemCompetence.id,
      //   });
      // }
    }

    await this.evaluationItemCompetencesService.createMany(model);
    await this.mailerService.sendMail({
      organizationId: user.organizationId,
      messageType: MessageTemplateEnum.NEW_EVALUATION,
      placeholderReplacements: {
        name: user.name,
      },
      recipients: [
        {
          address: user.email,
          name: user.name,
        },
      ],
    });
    return evaluation;
  }

  async findAll(
    where: Prisma.EvaluationWhereInput,
    user: User,
    queryParams?: QueryParams,
  ): Promise<PaginatedServiceResponse<EvaluationResponseDto>> {
    const result = await this.evaluationRepository.findAll(
      where,
      user,
      queryParams,
    );
    queryParams?.pagination.setTotal(result.total);
    const dataFormated = result.data.map(formatEvaluation);
    return {
      data: dataFormated || [],
      total: result.total,
    };
  }

  async findFeedbackList(
    where: Prisma.UserScoreWhereInput,
    user: User,
    evaluatedId?: number,
    queryParams?: QueryParams,
  ) {
    if (!where.evaluationCycleId) {
      return {
        data: [],
        total: 0,
      };
    }
    const result = await this.evaluationRepository.findFeedbackList(
      where,
      user,
      evaluatedId,
      queryParams,
    );
    queryParams?.pagination.setTotal(result.total);
    return {
      data: result.data || [],
      total: result.total,
    };
  }

  async findFeedbackByEvaluatedId(
    where: Prisma.UserScoreWhereInput,
    user: User,
  ) {
    const result = await this.evaluationRepository.findFeedbackByEvaluatedId(
      where,
      user,
    );
    return {
      data: result.data || [],
      total: result.total,
    };
  }

  async findOne(
    where: Prisma.EvaluationWhereUniqueInput,
  ): Promise<EvaluationResponseDto> {
    const result = await this.evaluationRepository.findOne(where);
    return formatEvaluation(result);
  }

  async findItemCompetencesByEvaluationId(
    where: Prisma.EvaluationWhereUniqueInput,
    user: User,
  ) {
    return this.evaluationItemCompetencesService.findAll(
      {
        evaluationId: where.id,
      },
      user,
    );
  }

  async update(
    where: Prisma.EvaluationWhereUniqueInput,
    data: EvaluationDto,
  ): Promise<Evaluation> {
    return this.evaluationRepository.update(where, data);
  }

  async delete(where: Prisma.EvaluationWhereUniqueInput): Promise<void> {
    await this.evaluationRepository.delete(where);
    await this.evaluationItemCompetencesService.delete({
      evaluationId: where.id,
    });
  }
}
