import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { User } from '../../users/entities/user.entity';
import { EvaluationCycleDto } from '../dto/evaluation-cycle.dto';
import { Evaluation, EvaluationCycle, Prisma } from '@prisma/client';
import { EvaluationCycleResponseDto } from '../dto/evaluation-cycleResponse.dto';

@Injectable()
export class EvaluationCyclesRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: EvaluationCycleDto, user: User): Promise<EvaluationCycle> {
    return this.prisma.evaluationCycle.create({
      data: {
        ...data,
        organizationId: user.organizationId,
      },
    });
  }

  async findAll(user: User): Promise<Array<EvaluationCycleResponseDto>> {
    return this.prisma.evaluationCycle.findMany({
      select: {
        id: true,
        name: true,
        description: true,
        cycleStartAt: true,
        cycleEndAt: true,
      },
      where: {
        organizationId: user.organizationId,
      },
    });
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
    return this.prisma.evaluationCycle.update({
      where,
      data,
    });
  }

  async delete(where: Prisma.EvaluationCycleWhereUniqueInput): Promise<void> {
    await this.prisma.evaluationCycle.delete({
      where,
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
}
