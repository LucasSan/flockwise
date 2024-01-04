import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { EvaluationItemCompetenceDto } from '../dto/evaluation-item-competence.dto';
import { Prisma } from '@prisma/client';
import { IEvaluationItemCompetence } from '../interfaces/evaluation-item-competence.interface';

@Injectable()
export class EvaluationItemCompetencesRepository {
  constructor(private readonly prisma: PrismaService) {}
  async createMany(data: Array<EvaluationItemCompetenceDto>) {
    return this.prisma.evaluationItemCompetences.createMany({
      data,
    });
  }

  async findAll(where: Prisma.EvaluationItemCompetencesWhereInput) {
    return this.prisma.evaluationItemCompetences.findMany({
      select: {
        id: true,
        evaluationId: true,
        itemCompetenceId: true,
        partialScore: true,
        scoreRange: {
          select: {
            id: true,
            score: true,
            name: true,
          },
        },
      },
      where,
    });
  }

  async findOne(where: Prisma.EvaluationItemCompetencesWhereUniqueInput) {
    return this.prisma.evaluationItemCompetences.findUnique({
      select: {
        id: true,
        evaluationId: true,
        itemCompetenceId: true,
        partialScore: true,
        scoreRange: {
          select: {
            id: true,
            score: true,
            name: true,
          },
        },
      },
      where,
    });
  }

  async update(
    where: Prisma.EvaluationItemCompetencesWhereInput,
    data: IEvaluationItemCompetence,
  ) {
    return this.prisma.evaluationItemCompetences.updateMany({
      where,
      data,
    });
  }

  async delete(
    where: Prisma.EvaluationItemCompetencesWhereInput,
  ): Promise<void> {
    await this.prisma.evaluationItemCompetences.deleteMany({
      where,
    });
  }

  async getAvgPairScoreByItemCompetenceId(
    evaluationCycleId: number,
    userId: number,
    evaluationTypeId: number,
    itemCompetenceId: number,
  ): Promise<number> {
    const pairEvaluationDetail = await this.prisma.evaluation.findMany({
      where: {
        evaluationCycleId,
        userId,
        evaluationTypeId,
      },
    });

    let sumPairScore = 0;
    for (const evaluation of pairEvaluationDetail) {
      const evaluationItemCompetenceDetail =
        await this.prisma.evaluationItemCompetences.findFirst({
          where: {
            evaluationId: evaluation.id,
            itemCompetenceId,
          },
        });
      if (evaluationItemCompetenceDetail) {
        const scoreRange = await this.prisma.scoreRange.findFirst({
          where: { id: evaluationItemCompetenceDetail.scoreRangeId },
        });
        sumPairScore += scoreRange.score;
      }
    }
    return sumPairScore / pairEvaluationDetail.length;
  }
}
