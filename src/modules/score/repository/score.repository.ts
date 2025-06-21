import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';

@Injectable()
export class ScoreRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findScoreRange(scoreRangeId: number) {
    return this.prisma.scoreRange.findUnique({
      where: { id: scoreRangeId },
    });
  }

  async findItemCompetence(itemCompeteceId: number) {
    return this.prisma.itemCompetences.findUnique({
      where: { id: itemCompeteceId },
    });
  }

  async findEvaluations(evaluationCycleId: number, userId: number) {
    return this.prisma.evaluation.findMany({
      where: {
        evaluationCycleId,
        userId,
      },
    });
  }

  async findEvaluationType(evaluationTypeId: number) {
    return this.prisma.evaluationType.findUnique({
      where: { id: evaluationTypeId },
    });
  }

  async findEvaluationItemCompetences(evaluationId: number) {
    return this.prisma.evaluationItemCompetences.findMany({
      where: { evaluationId },
    });
  }

  async findUserScore(evaluatedId: number, evaluationCycleId: number) {
    return this.prisma.userScore.findFirst({
      where: {
        evaluatedId,
        evaluationCycleId,
      },
    });
  }

  async createUserScore(data: {
    evaluatedId: number;
    evaluationCycleId: number;
    autoScore: number;
    leaderScore: number;
    pairScore: number;
    firstFinalScore: number;
  }) {
    return this.prisma.userScore.create({
      data,
    });
  }

  async updateUserScore(
    id: number,
    data: {
      autoScore: number;
      leaderScore: number;
      pairScore: number;
      firstFinalScore: number;
    },
  ) {
    return this.prisma.userScore.update({
      where: { id },
      data,
    });
  }
}
