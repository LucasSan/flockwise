import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { User } from '../users/entities/user.entity';
import { CreateEvaluationCycleDto } from './dto/create-evaluation-cycle.dto';
import { UpdateEvaluationCycleDto } from './dto/update-evaluation-cycle.dto';

@Injectable()
export class EvaluationCyclesService {
  constructor(private readonly prisma: PrismaService) {}
  async create(createEvaluationCycleDto: CreateEvaluationCycleDto, user: User) {
    const evaluationCycle = await this.prisma.evaluationCycle.create({
      data: {
        ...createEvaluationCycleDto,
        organizationId: user.organizationId,
      },
    });
    return evaluationCycle;
  }

  async findAll(user: User) {
    const evaluationCycles = await this.prisma.evaluationCycle.findMany({
      where: {
        organizationId: user.organizationId,
      },
    });
    return evaluationCycles;
  }

  async findOne(id: number, user: User) {
    const evaluationCycle = await this.prisma.evaluationCycle.findFirst({
      where: {
        id,
        organizationId: user.organizationId,
      },
    });
    return evaluationCycle;
  }

  async update(id: number, updateEvaluationCycleDto: UpdateEvaluationCycleDto) {
    const evaluationCycle = await this.prisma.evaluationCycle.update({
      where: {
        id,
      },
      data: updateEvaluationCycleDto,
    });
    return evaluationCycle;
  }

  async remove(id: number) {
    const evaluationCycle = await this.prisma.evaluationCycle.delete({
      where: {
        id,
      },
    });
    return evaluationCycle;
  }

  async findEvaluationsByEvaluationCycleId(id: number, user: User) {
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
