import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateEvaluationCycleDto } from './dto/create-evaluation-cycle.dto';
import { UpdateEvaluationCycleDto } from './dto/update-evaluation-cycle.dto';

@Injectable()
export class EvaluationCyclesService {
  constructor(private readonly prisma: PrismaService) {}
  async create(createEvaluationCycleDto: CreateEvaluationCycleDto) {
    const evaluationCycle = await this.prisma.evaluationCycle.create({
      data: createEvaluationCycleDto,
    });
    return evaluationCycle;
  }

  async findAll() {
    const evaluationCycles = await this.prisma.evaluationCycle.findMany();
    return evaluationCycles;
  }

  async findOne(id: number) {
    const evaluationCycle = await this.prisma.evaluationCycle.findFirst({
      where: { id },
    });
    return evaluationCycle;
  }

  async update(id: number, updateEvaluationCycleDto: UpdateEvaluationCycleDto) {
    return `This action updates a #${id} evaluationCycle`;
  }

  async remove(id: number) {
    const evaluationCycle = await this.prisma.evaluationCycle.delete({
      where: { id },
    });
    return evaluationCycle;
  }

  async findEvaluationsByEvaluationCycleId(id: number) {
    const evaluations = await this.prisma.evaluationCycle
      .findFirst({ where: { id } })
      .evaluations();
    return evaluations;
  }
}
