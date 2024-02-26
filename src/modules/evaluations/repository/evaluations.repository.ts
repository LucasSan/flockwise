import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { EvaluationDto } from '../dto/evaluation.dto';
import { Evaluation, Prisma } from '@prisma/client';
import { QueryParams } from '@common/interfaces/reusable';
import { EvaluationUpdateDto } from '../dto/evaluationUpdate.dto';

@Injectable()
export class EvaluationsRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: EvaluationDto): Promise<Evaluation> {
    return this.prisma.evaluation.create({
      data,
    });
  }

  async findAll(where: Prisma.EvaluationWhereInput, queryParams?: QueryParams) {
    const { orderBy, pagination } = queryParams ?? {};

    const countTotal = await this.prisma.evaluation.count({
      where,
    });
    const data = await this.prisma.evaluation.findMany({
      take: pagination?.limit ? +pagination.limit : undefined,
      skip: pagination?.offset ? +pagination.offset : undefined,
      orderBy,
      select: {
        id: true,
        status: true,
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

    return {
      data: data || [],
      total: countTotal,
    };
  }

  async findOne(where: Prisma.EvaluationWhereUniqueInput) {
    return this.prisma.evaluation.findUnique({
      select: {
        id: true,
        status: true,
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

  async delete(where: Prisma.EvaluationWhereUniqueInput): Promise<void> {
    await this.prisma.evaluation.delete({
      where,
    });
  }

  async findFeedbackList(
    where: Prisma.UserScoreWhereInput,
    queryParams?: QueryParams,
  ) {
    const { orderBy, pagination } = queryParams ?? {};

    const countTotal = await this.prisma.userScore.count({
      where,
    });
    const data = await this.prisma.userScore.findMany({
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
          },
        },
      },
      where,
    });

    return {
      data: data || [],
      total: countTotal,
    };
  }
}
