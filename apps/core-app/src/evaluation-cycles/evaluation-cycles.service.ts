import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { User } from '../users/entities/user.entity';
import { CreateEvaluationCycleDto } from './dto/create-evaluation-cycle.dto';
import { UpdateEvaluationCycleDto } from './dto/update-evaluation-cycle.dto';
import { Evaluation, EvaluationCycle } from '@prisma/client';

@Injectable()
export class EvaluationCyclesService {
  constructor(private readonly prisma: PrismaService) {}
  async create(
    createEvaluationCycleDto: CreateEvaluationCycleDto,
    user: User,
  ): Promise<EvaluationCycle> {
    const evaluationCycle = await this.prisma.evaluationCycle.create({
      data: {
        ...createEvaluationCycleDto,
        organizationId: user.organizationId,
      },
    });
    return evaluationCycle;
  }

  async findAll(user: User): Promise<Array<EvaluationCycle>> {
    const evaluationCycles = await this.prisma.evaluationCycle.findMany({
      where: {
        organizationId: user.organizationId,
      },
    });
    return evaluationCycles;
  }

  async findOne(id: number, user: User): Promise<EvaluationCycle> {
    const evaluationCycle = await this.prisma.evaluationCycle.findFirst({
      where: {
        id,
        organizationId: user.organizationId,
      },
    });
    return evaluationCycle;
  }

  async update(
    id: number,
    updateEvaluationCycleDto: UpdateEvaluationCycleDto,
  ): Promise<EvaluationCycle> {
    const evaluationCycle = await this.prisma.evaluationCycle.update({
      where: {
        id,
      },
      data: updateEvaluationCycleDto,
    });
    return evaluationCycle;
  }

  async remove(id: number): Promise<EvaluationCycle> {
    const evaluationCycle = await this.prisma.evaluationCycle.delete({
      where: {
        id,
      },
    });
    return evaluationCycle;
  }

  async findEvaluationsByEvaluationCycleId(
    id: number,
    user: User,
  ): Promise<Array<Evaluation>> {
    const evaluations = await this.prisma.evaluationCycle
      .findFirst({
        where: {
          id,
          organizationId: user.organizationId,
        },
      })
      .evaluations();
    return evaluations;
  }
}
