import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { EvaluationDto } from '../dto/evaluation.dto';
import { Evaluation, Prisma } from '@prisma/client';

@Injectable()
export class EvaluationsRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: EvaluationDto): Promise<Evaluation> {
    return this.prisma.evaluation.create({
      data,
    });
  }

  async findAll(where: Prisma.EvaluationWhereInput) {
    return this.prisma.evaluation.findMany({
      select: {
        id: true,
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

  async findOne(where: Prisma.EvaluationWhereUniqueInput) {
    return this.prisma.evaluation.findUnique({
      select: {
        id: true,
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
    data: EvaluationDto,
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
}
