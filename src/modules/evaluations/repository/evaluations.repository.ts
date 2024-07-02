import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { EvaluationDto } from '../dto/evaluation.dto';
import {
  Evaluation,
  EvaluationStatusEnum,
  EvaluationTypeEnum,
  Prisma,
} from '@prisma/client';
import { QueryParams } from '@common/interfaces/reusable';
import { EvaluationUpdateDto } from '../dto/evaluationUpdate.dto';
import { formatEvaluation } from '../services/mapper';
import { User } from '@modules/users/entities/user.entity';

@Injectable()
export class EvaluationsRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: EvaluationDto): Promise<Evaluation> {
    return this.prisma.evaluation.create({
      data,
    });
  }

  async findAll(
    where: Prisma.EvaluationWhereInput,
    user: User,
    queryParams?: QueryParams,
  ) {
    if (where.evaluationCycleId === 0) {
      return {
        data: [],
        total: 0,
      };
    }
    const { orderBy, pagination } = queryParams ?? {};

    const userLeader = await this.prisma.userLeader.findMany({
      where: {
        leaderId: user.id,
      },
    });

    const whereUser = {
      ...where,
      OR: [
        {
          user: {
            id: { in: [user.id] },
          },
        },
        {
          userEvaluator: {
            id: user.id,
          },
        },
      ],
    };

    const userId = Object.keys(where).find((key) => key === 'userId');
    if (userId) whereUser.OR[0].user.id.in.push(Number(where.userId));
    if (userLeader && userLeader.length) {
      for (const itemUserLeader of userLeader) {
        if (itemUserLeader.evaluationCycleId !== null) {
          whereUser.OR[0].user.id.in.push(itemUserLeader.userId);
        }
      }
    }

    const countTotal = await this.prisma.evaluation.count({
      where: whereUser,
    });
    const data = await this.prisma.evaluation.findMany({
      take: pagination?.limit ? +pagination.limit : undefined,
      skip: pagination?.offset ? +pagination.offset : undefined,
      orderBy,
      select: {
        id: true,
        status: true,
        strength: true,
        improvement: true,
        user: {
          select: {
            id: true,
            name: true,
            roles: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
        evaluationType: {
          select: {
            id: true,
            name: true,
            weight: true,
          },
        },
        userEvaluator: {
          select: {
            id: true,
            name: true,
            roles: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
        evaluationCycle: {
          select: {
            id: true,
            name: true,
          },
        },
        evaluationItemCompetences: {
          select: {
            id: true,
            evaluationId: true,
            finalScorePerItemCompetence: true,
            scoreRange: {
              select: {
                id: true,
                score: true,
                scoreName: true,
              },
            },
            itemCompetence: {
              select: {
                id: true,
                name: true,
                autoWeight: true,
                leaderWeight: true,
                pairsWeight: true,
                finalWeight: true,
                competence: {
                  select: {
                    id: true,
                    name: true,
                  },
                },
              },
            },
          },
        },
      },
      where: whereUser,
    });

    return {
      data: data || [],
      total: countTotal,
    };
  }

  async findOne(where: Prisma.EvaluationWhereInput) {
    return this.prisma.evaluation.findFirst({
      select: {
        id: true,
        status: true,
        strength: true,
        improvement: true,
        user: {
          select: {
            id: true,
            name: true,
          },
        },
        evaluationType: {
          select: {
            id: true,
            name: true,
            weight: true,
          },
        },
        userEvaluator: {
          select: {
            id: true,
            name: true,
          },
        },
        evaluationCycle: {
          select: {
            id: true,
            name: true,
          },
        },
        evaluationItemCompetences: {
          select: {
            id: true,
            evaluationId: true,
            itemCompetence: {
              select: {
                id: true,
                name: true,
                autoWeight: true,
                leaderWeight: true,
                pairsWeight: true,
                competence: {
                  select: {
                    id: true,
                    name: true,
                  },
                },
              },
            },
          },
        },
      },
      where,
    });
  }

  async update(
    where: Prisma.EvaluationWhereUniqueInput,
    data: EvaluationUpdateDto,
  ): Promise<Evaluation> {
    return this.prisma.evaluation.update({
      where,
      data,
    });
  }

  async updateStatus(
    where: Prisma.EvaluationWhereUniqueInput,
  ): Promise<Evaluation> {
    return this.prisma.evaluation.update({
      where,
      data: {
        status: EvaluationStatusEnum.PENDING,
      },
    });
  }

  async delete(where: Prisma.EvaluationWhereUniqueInput): Promise<void> {
    const evaluation = await this.findOne(where);
    const getAllEvaluationsForThisUser = await this.prisma.evaluation.findMany({
      where: {
        user: {
          id: evaluation.user.id,
        },
        evaluationCycleId: evaluation.evaluationCycle.id,
      },
    });
    const evaluationType = evaluation.evaluationType.name;
    const userScore = await this.prisma.userScore.findMany({
      where: {
        evaluatedId: evaluation.user.id,
        evaluationCycleId: evaluation.evaluationCycle.id,
      },
    });

    if (getAllEvaluationsForThisUser.length > 1) {
      if (evaluationType === EvaluationTypeEnum.AUTO) {
        await this.prisma.userScore.update({
          data: {
            autoScore: null,
          },
          where: {
            id: userScore[0].id,
          },
        });
      } else if (evaluationType === EvaluationTypeEnum.LEADER) {
        await this.prisma.userScore.update({
          data: {
            leaderScore: null,
          },
          where: {
            id: userScore[0].id,
          },
        });
      } else if (evaluationType === EvaluationTypeEnum.PAIR) {
        await this.prisma.userScore.update({
          data: {
            pairScore: null,
          },
          where: {
            id: userScore[0].id,
          },
        });
      }
    } else {
      await this.prisma.userScore.delete({
        where: {
          id: userScore[0].id,
        },
      });
    }

    await this.prisma.evaluation.delete({
      where,
    });
  }

  async findFeedbackList(
    where: Prisma.UserScoreWhereInput,
    user: User,
    evaluatedId?: number,
    queryParams?: QueryParams,
  ) {
    const { orderBy, pagination } = queryParams ?? {};
    const usersUnderLeadership = await this.prisma.userLeader.findMany({
      where: { leaderId: user.id },
    });
    const userList = [user.id];
    if (usersUnderLeadership.length) {
      userList.push(
        ...usersUnderLeadership.map((userLeader) => userLeader.userId),
      );
    }
    if (evaluatedId) userList.push(evaluatedId);

    where.evaluatedId = {
      in: userList,
    };

    const countTotal = await this.prisma.userScore.count({
      where,
    });
    const dataUserScore = await this.prisma.userScore.findMany({
      take: pagination?.limit ? +pagination.limit : undefined,
      skip: pagination?.offset ? +pagination.offset : undefined,
      orderBy,
      select: {
        id: true,
        autoScore: true,
        leaderScore: true,
        pairScore: true,
        firstFinalScore: true,
        evaluatedId: true,
        evaluationCycleId: true,
        user: {
          select: {
            id: true,
            name: true,
            roles: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
      where,
    });

    return {
      data: dataUserScore || [],
      total: countTotal,
    };
  }

  async findFeedbackByEvaluatedId(
    where: Prisma.UserScoreWhereInput,
    user: User,
  ) {
    const countTotal = await this.prisma.userScore.count({
      where,
    });

    let result;
    const userScore = await this.findFeedbackList(
      { ...where },
      user,
      Number(where.evaluatedId),
    );

    const evaluations = await this.findAll(
      {
        userId: Number(where.evaluatedId),
        evaluationCycleId: Number(where.evaluationCycleId),
      },
      user,
    );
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
}
