import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateEvaluationItemCompetenceDto } from './dto/create-evaluation-item-competence.dto';
import { UpdateEvaluationItemCompetenceDto } from './dto/update-evaluation-item-competence.dto';

@Injectable()
export class EvaluationItemCompetencesService {
  constructor(private readonly prisma: PrismaService) {}
  async create(
    createEvaluationItemCompetenceDto: CreateEvaluationItemCompetenceDto,
  ) {
    const evaluationItemCompetence =
      await this.prisma.evaluationItemCompetences.create({
        data: createEvaluationItemCompetenceDto,
      });
    return evaluationItemCompetence;
  }

  async createMany(
    createEvaluationItemCompetenceDto: CreateEvaluationItemCompetenceDto[],
  ) {
    const evaluationItemCompetence =
      await this.prisma.evaluationItemCompetences.createMany({
        data: createEvaluationItemCompetenceDto,
      });
    return evaluationItemCompetence;
  }

  async findAll() {
    const evaluationItemCompetences =
      await this.prisma.evaluationItemCompetences.findMany();
    return evaluationItemCompetences;
  }

  async findOne(id: number) {
    const evaluationItemCompetence =
      await this.prisma.evaluationItemCompetences.findFirst({
        where: { id },
      });
    return evaluationItemCompetence;
  }

  async update(
    id: number,
    updateEvaluationItemCompetenceDto: UpdateEvaluationItemCompetenceDto,
  ) {
    return `This action updates a #${id} evaluationItemCompetence`;
  }

  async removeByEvaluationId(id: number) {
    const evaluationItemCompetence =
      await this.prisma.evaluationItemCompetences.deleteMany({
        where: { evaluationId: id },
      });
    return evaluationItemCompetence;
  }

  async remove(id: number) {
    const evaluationItemCompetence =
      await this.prisma.evaluationItemCompetences.delete({
        where: { id },
      });
    return evaluationItemCompetence;
  }
}
