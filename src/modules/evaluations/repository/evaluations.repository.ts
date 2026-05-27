import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { EvaluationDto } from '../dto/evaluation.dto';
import {
  Evaluation,
  EvaluationStatusEnum,
  Prisma,
} from '@prisma/client';
import { QueryParams } from '@common/interfaces/reusable';
import { EvaluationUpdateDto } from '../dto/evaluationUpdate.dto';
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

    console.log('00- PASSA AQUI: ', data);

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
    await this.prisma.evaluation.delete({ where });
  }

  async findFeedbackList(
    where: Prisma.UserScoreWhereInput,
    queryParams?: QueryParams,
  ) {
    const { orderBy, pagination } = queryParams ?? {};
    const countTotal = await this.prisma.userScore.count({ where });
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
}
