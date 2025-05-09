import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { User } from '../../users/entities/user.entity';
import { EvaluationCycleDto } from '../dto/evaluation-cycle.dto';
import { Evaluation, EvaluationCycle, Prisma } from '@prisma/client';
import { EvaluationCycleResponseDto } from '../dto/evaluation-cycleResponse.dto';
import {
  PaginatedServiceResponse,
  QueryParams,
} from '@common/interfaces/reusable';

@Injectable()
export class EvaluationCyclesRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: EvaluationCycleDto, user: User): Promise<EvaluationCycle> {
    const { scoreRangeName, ...rest } = data;
    const result = await this.prisma.evaluationCycle.create({
      data: {
        ...rest,
        organizationId: user.organizationId,
      },
    });
    const scoreRanges = await this.prisma.scoreRange.findMany({
      where: {
        organizationId: user.organizationId,
        name: scoreRangeName,
      },
    });
    for (const item of scoreRanges) {
      await this.prisma.scoreRangeEvaluationCycle.create({
        data: {
          evaluationCycleId: result.id,
          scoreRangeId: item.id,
        },
      });
    }

    return result;
  }

  async findAll(
    where: Prisma.EvaluationCycleWhereInput,
    user: User,
    queryParams?: QueryParams,
  ): Promise<PaginatedServiceResponse<EvaluationCycleResponseDto>> {
    const { orderBy, pagination } = queryParams ?? {};

    const countTotal = await this.prisma.evaluationCycle.count({
      where: {
        ...where,
        organizationId: user.organizationId,
      },
    });
    const data = await this.prisma.evaluationCycle.findMany({
      take: pagination?.limit ? +pagination.limit : undefined,
      skip: pagination?.offset ? +pagination.offset : undefined,
      orderBy,
      select: {
        id: true,
        name: true,
        description: true,
        cycleStartAt: true,
        cycleEndAt: true,
        scoreRangeEvaluationCycle: {
          select: {
            scoreRangeId: true,
            scoreRange: {
              select: {
                id: true,
                score: true,
                name: true,
                scoreName: true,
              },
            },
          },
        },
      },
      where: {
        organizationId: user.organizationId,
        isActive: true,
      },
    });

    return {
      data: data || [],
      total: countTotal,
    };
  }

  async findOne(
    where: Prisma.EvaluationCycleWhereUniqueInput,
    user: User,
  ): Promise<EvaluationCycleResponseDto | null> {
    return this.prisma.evaluationCycle.findUnique({
      select: {
        id: true,
        name: true,
        description: true,
        cycleStartAt: true,
        cycleEndAt: true,
        scoreRangeEvaluationCycle: {
          select: {
            scoreRangeId: true,
            scoreRange: {
              select: {
                id: true,
                score: true,
                name: true,
                scoreName: true,
              },
            },
          },
        },
      },
      where: {
        ...where,
        organizationId: user.organizationId,
      },
    });
  }

  async update(
    where: Prisma.EvaluationCycleWhereUniqueInput,
    data: EvaluationCycleDto,
  ): Promise<EvaluationCycle> {
    const { scoreRangeName, ...rest } = data;
    const result = await this.prisma.evaluationCycle.update({
      where,
      data: rest,
    });
    const scoreRanges = await this.prisma.scoreRange.findMany({
      where: {
        organizationId: result.organizationId,
        name: scoreRangeName,
      },
    });
    for (const item of scoreRanges) {
      await this.prisma.scoreRangeEvaluationCycle.deleteMany({
        where: {
          evaluationCycleId: result.id,
          scoreRangeId: item.id,
        },
      });
      await this.prisma.scoreRangeEvaluationCycle.create({
        data: {
          evaluationCycleId: result.id,
          scoreRangeId: item.id,
        },
      });
    }
    return result;
  }

  async delete(where: Prisma.EvaluationCycleWhereUniqueInput): Promise<void> {
    await this.prisma.evaluationCycle.update({
      where,
      data: {
        isActive: false,
      },
    });
  }

  async findEvaluationsByEvaluationCycleId(
    where: Prisma.EvaluationCycleWhereUniqueInput,
    user: User,
  ): Promise<Array<Evaluation>> {
    return this.prisma.evaluationCycle
      .findUnique({
        where: {
          ...where,
          organizationId: user.organizationId,
        },
      })
      .evaluations();
  }

  async getStats(where: Prisma.EvaluationCycleWhereInput, user: User) {
    const evaluationCycleData = await this.prisma.evaluationCycle.findMany({
      where: {
        ...where,
        organizationId: user.organizationId,
      },
    });

    const evaluationsData = [];
    for (const evaluationCycle of evaluationCycleData) {
      const data = await this.prisma.evaluation.findMany({
        where: {
          evaluationCycleId: {
            in: evaluationCycleData.map((item) => item.id),
          },
        },
      });
      evaluationsData.push({
        evaluationCycleId: evaluationCycle.id,
        evaluationCycleName: evaluationCycle.name,
        evaluations: {
          completed: data.filter((item) => item.status === 'COMPLETED').length,
          inProgress: data.filter((item) => item.status === 'IN_PROGRESS')
            .length,
          pending: data.filter((item) => item.status === 'PENDING').length,
        },
      });
    }

    return evaluationsData;
  }
}
