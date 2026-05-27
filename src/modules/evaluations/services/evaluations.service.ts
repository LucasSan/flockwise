import { Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { EvaluationDto } from '../dto/evaluation.dto';
import {
  Evaluation,
  EvaluationTypeEnum,
  Prisma,
} from '@prisma/client';
import { EvaluationsRepository } from '../repository/evaluations.repository';
import { UsersRepository } from '@modules/users/repository/users.repository';
import { EvaluationResponseDto } from '../dto/evaluationResponse.dto';
import {
  PaginatedServiceResponse,
  QueryParams,
} from '@common/interfaces/reusable';
import { EvaluationItemCompetencesService } from '@modules/evaluation-item-competences/services/evaluation-item-competences.service';
import { RolesCompetenceRepository } from '@modules/roles-competence/repository/roles-competence.repository';
import { formatEvaluation } from './mapper';
import { User } from '@modules/users/entities/user.entity';
import { UserLeaderRepository } from '@modules/user-leader/repository/user-leader.repository';
import { UserPairRepository } from '@modules/user-pair/repository/user-pair.repository';
import { EvaluationTypesRepository } from '@modules/evaluation-types/repository/evaluation-type.repository';
import { PrismaService } from '@database/prisma.service';
import { EvaluationCreatedEvent } from '../events/evaluation-created.event';

@Injectable()
export class EvaluationsService {
  constructor(
    private readonly evaluationRepository: EvaluationsRepository,
    private readonly evaluationItemCompetencesService: EvaluationItemCompetencesService,
    private readonly usersRepository: UsersRepository,
    private readonly rolesCompetencesRepository: RolesCompetenceRepository,
    private readonly userLeaderRepository: UserLeaderRepository,
    private readonly userPairRepository: UserPairRepository,
    private readonly evaluationTypesRepository: EvaluationTypesRepository,
    private readonly prisma: PrismaService,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async create(data: EvaluationDto, user?: User): Promise<Evaluation> {
    const evaluationType = await this.evaluationTypesRepository.findOne(
      { id: data.evaluationTypeId },
      user,
    );

    // Set up leader/pair relationships before the core transaction
    if (evaluationType.name === EvaluationTypeEnum.PAIR) {
      const pairs = await this.userPairRepository.findAll({
        userId: data.userId,
        evaluationCycleId: null,
      });
      for (const item of pairs.data) {
        await this.userPairRepository.create({
          pairId: item.pairId,
          userId: item.userId,
          evaluationCycleId: data.evaluationCycleId,
        });
      }
    }

    if (evaluationType.name === EvaluationTypeEnum.LEADER) {
      const leaders = await this.userLeaderRepository.findAll({
        userId: data.userId,
        evaluationCycleId: null,
      });
      if (leaders.data.length > 0) {
        await this.userLeaderRepository.create({
          leaderId: leaders.data[0].leaderId,
          userId: leaders.data[0].userId,
          evaluationCycleId: data.evaluationCycleId,
        });
      }
    }

    // Fetch role competences before the transaction to avoid holding locks longer than needed
    const userData = await this.usersRepository.findOne({ id: data.userId });
    const competencesByRoleId = await this.rolesCompetencesRepository.findAll({
      roleId: userData.roleId,
    });

    const itemsData = competencesByRoleId.data.flatMap((competence) =>
      competence.rolesItemsCompetence.map((ic) => ({
        itemCompetenceId: ic.itemCompetence.id,
      })),
    );

    // Atomic: create evaluation + item competences in a single transaction
    const evaluation = await this.prisma.$transaction(async (tx) => {
      const created = await tx.evaluation.create({ data });

      if (itemsData.length > 0) {
        await tx.evaluationItemCompetences.createMany({
          data: itemsData.map((item) => ({
            evaluationId: created.id,
            itemCompetenceId: item.itemCompetenceId,
          })),
        });
      }

      return created;
    });

    // Emit event — notification and email are handled asynchronously by listener
    this.eventEmitter.emit(
      'evaluation.created',
      new EvaluationCreatedEvent(
        user.organizationId,
        user.email,
        user.name,
        data.evaluatorId,
      ),
    );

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
      return { data: [], total: 0 };
    }

    const subordinates = await this.prisma.userLeader.findMany({
      where: { leaderId: user.id },
    });
    const userList = [user.id];
    if (subordinates.length) {
      userList.push(...subordinates.map((ul) => ul.userId));
    }
    if (evaluatedId) userList.push(evaluatedId);
    where.evaluatedId = { in: userList };

    const result = await this.evaluationRepository.findFeedbackList(
      where,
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
    const countTotal = await this.prisma.userScore.count({ where });

    const subordinates = await this.prisma.userLeader.findMany({
      where: { leaderId: user.id },
    });
    const userList = [user.id, ...subordinates.map((ul) => ul.userId)];
    const evaluatedId = Number(where.evaluatedId);
    if (evaluatedId) userList.push(evaluatedId);

    const userScore = await this.evaluationRepository.findFeedbackList(
      { ...where, evaluatedId: { in: userList } },
      undefined,
    );

    const evaluations = await this.evaluationRepository.findAll(
      {
        userId: evaluatedId,
        evaluationCycleId: Number(where.evaluationCycleId),
      },
      user,
    );

    let result: any;
    for (const item of evaluations.data) {
      const itemData = formatEvaluation(item);
      if (!result) result = itemData;

      if (itemData.evaluationType.name === EvaluationTypeEnum.AUTO) {
        result.improvementAuto = itemData.improvement;
        result.strengthAuto = itemData.strength;
      } else if (itemData.evaluationType.name === EvaluationTypeEnum.LEADER) {
        result.improvementLeader = itemData.improvement;
        result.strengthLeader = itemData.strength;
      }
      delete result.improvement;
      delete result.strength;

      if (userScore.data.length) {
        result.finalScore = userScore.data[0].firstFinalScore;
        result.autoScore = userScore.data[0].autoScore;
        result.leaderScore = userScore.data[0].leaderScore;
      }

      for (
        let indexCompetence = 0;
        indexCompetence < itemData.competence.length;
        indexCompetence++
      ) {
        for (
          let indexItemCompetence = 0;
          indexItemCompetence <
          itemData.competence[indexCompetence].itemCompetences.length;
          indexItemCompetence++
        ) {
          const itemCompetenceModel =
            itemData.competence[indexCompetence].itemCompetences[
              indexItemCompetence
            ];
          if (item.evaluationType.name === EvaluationTypeEnum.AUTO) {
            result.competence[indexCompetence].itemCompetences[
              indexItemCompetence
            ].scoreByEvaluatorType.autoScore = itemCompetenceModel.score;
          }
          if (item.evaluationType.name === EvaluationTypeEnum.LEADER) {
            result.competence[indexCompetence].itemCompetences[
              indexItemCompetence
            ].scoreByEvaluatorType.leaderScore = itemCompetenceModel.score;
          }
          if (item.evaluationType.name === EvaluationTypeEnum.PAIR) {
            if (
              !result.competence[indexCompetence].itemCompetences[
                indexItemCompetence
              ].pair
            ) {
              result.competence[indexCompetence].itemCompetences[
                indexItemCompetence
              ].scoreByEvaluatorType.pair = [];
            }
            result.competence[indexCompetence].itemCompetences[
              indexItemCompetence
            ].scoreByEvaluatorType.pair.push({
              pairScore: itemCompetenceModel.score,
            });
          }
        }
      }
    }

    return {
      data: result || [],
      total: countTotal,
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

  async updateStatus(
    where: Prisma.EvaluationWhereUniqueInput,
  ): Promise<Evaluation> {
    return this.evaluationRepository.updateStatus(where);
  }

  async delete(where: Prisma.EvaluationWhereUniqueInput): Promise<void> {
    const evaluation = await this.evaluationRepository.findOne(where);

    const evaluationCount = await this.prisma.evaluation.count({
      where: {
        userId: evaluation.user.id,
        evaluationCycleId: evaluation.evaluationCycle.id,
      },
    });

    const userScore = await this.prisma.userScore.findFirst({
      where: {
        evaluatedId: evaluation.user.id,
        evaluationCycleId: evaluation.evaluationCycle.id,
      },
    });

    if (userScore) {
      if (evaluationCount > 1) {
        const scoreField =
          evaluation.evaluationType.name === EvaluationTypeEnum.AUTO
            ? 'autoScore'
            : evaluation.evaluationType.name === EvaluationTypeEnum.LEADER
              ? 'leaderScore'
              : 'pairScore';
        await this.prisma.userScore.update({
          data: { [scoreField]: null },
          where: { id: userScore.id },
        });
      } else {
        await this.prisma.userScore.delete({ where: { id: userScore.id } });
      }
    }

    await this.evaluationRepository.delete(where);
    await this.evaluationItemCompetencesService.delete({
      evaluationId: where.id,
    });
  }
}
