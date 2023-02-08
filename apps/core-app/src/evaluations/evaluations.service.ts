import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateEvaluationDto } from './dto/create-evaluation.dto';
import { UpdateEvaluationDto } from './dto/update-evaluation.dto';

@Injectable()
export class EvaluationsService {
  constructor(private readonly prisma: PrismaService) {}
  async create(createEvaluationDto: CreateEvaluationDto) {
    const user = await this.prisma.evaluation.create({
      data: createEvaluationDto,
    });
    return user;
  }

  async findAll() {
    const evaluations = await this.prisma.evaluation.findMany();
    return evaluations;
  }

  async findOne(id: number) {
    const evaluation = await this.prisma.evaluation.findFirst({
      where: { id },
    });
    return evaluation;
  }

  async update(id: number, updateEvaluationDto: UpdateEvaluationDto) {
    return `This action updates a #${id} evaluation`;
  }

  async remove(id: number) {
    const evaluation = await this.prisma.evaluation.delete({
      where: { id },
    });
    return evaluation;
  }
}
