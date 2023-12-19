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

  async findAll(
    where: Prisma.EvaluationWhereInput,
  ): Promise<Array<Evaluation>> {
    return this.prisma.evaluation.findMany({
      where,
    });
  }

  async findOne(where: Prisma.EvaluationWhereUniqueInput): Promise<Evaluation> {
    return this.prisma.evaluation.findFirst({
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
