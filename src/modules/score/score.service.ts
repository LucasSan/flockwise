import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { EvaluationTypeEnum } from '@prisma/client';

@Injectable()
export class ScoreService {
  constructor(private readonly prisma: PrismaService) {}

  async generatePartialScore(
    itemCompeteceId: number,
    scoreRangeId: number,
    evaluationType: EvaluationTypeEnum,
  ): Promise<{ partialScore: number }> {
    const scoreRange = await this.prisma.scoreRange.findUnique({
      where: { id: scoreRangeId },
    });
    const itemCompetenceDetail = await this.prisma.itemCompetences.findUnique({
      where: { id: itemCompeteceId },
    });
    if (evaluationType === EvaluationTypeEnum.AUTO) {
      const partialScore =
        (scoreRange.score * itemCompetenceDetail.autoWeight) / 100;
      return {
        partialScore,
      };
    }
    if (evaluationType === EvaluationTypeEnum.LEADER) {
      const partialScore =
        (scoreRange.score * itemCompetenceDetail.leaderWeight) / 100;
      return {
        partialScore,
      };
    }
    if (evaluationType === EvaluationTypeEnum.PAIR) {
      const partialScore =
        (scoreRange.score * itemCompetenceDetail.pairsWeight) / 100;
      return {
        partialScore,
      };
    }
    return { partialScore: 0 };
  }

  async generatePartialTotalScore(
    evaluationCycleId: number,
    userId: number,
  ): Promise<{
    totalAuto: number;
    totalLeader: number;
    totalPair: number;
    weightAuto: number;
    weightLeader: number;
    weightPair: number;
  }> {
    let totalAuto = 0;
    let totalLeader = 0;
    let totalPair = 0;
    let weightAuto = 0;
    let weightLeader = 0;
    let weightPair = 0;
    const evaluations = await this.prisma.evaluation.findMany({
      where: {
        evaluationCycleId,
        userId,
      },
    });
    for (const evaluation of evaluations) {
      const evaluationType = await this.prisma.evaluationType.findUnique({
        where: { id: evaluation.evaluationTypeId },
      });

      if (evaluationType.name === EvaluationTypeEnum.AUTO) {
        totalAuto = await this.sumTotals(evaluation.id);
        weightAuto = evaluationType.weight;
      }
      if (evaluationType.name === EvaluationTypeEnum.LEADER) {
        totalLeader = await this.sumTotals(evaluation.id);
        weightLeader = evaluationType.weight;
      }
      if (evaluationType.name === EvaluationTypeEnum.PAIR) {
        totalPair = await this.sumTotals(evaluation.id);
        weightPair = evaluationType.weight;
      }
    }

    return {
      totalAuto,
      totalLeader,
      totalPair,
      weightAuto,
      weightLeader,
      weightPair,
    };
  }

  async sumTotals(evaluationId: number): Promise<number> {
    const evaluationItemCompetences =
      await this.prisma.evaluationItemCompetences.findMany({
        where: { evaluationId },
      });
    let total = 0;
    for (const evaluationItemCompetence of evaluationItemCompetences) {
      total += Math.round(+evaluationItemCompetence.partialScore * 100) / 100;
    }
    return total;
  }

  async generateFinalScorePerEvaluationType(
    evaluationCycleId: number,
    userId: number,
    partialFinalScore: {
      totalAuto: number;
      totalLeader: number;
      totalPair: number;
      weightAuto: number;
      weightLeader: number;
      weightPair: number;
    },
  ) {
    const userScoreExist = await this.prisma.userScore.findFirst({
      where: {
        evaluatedId: userId,
        evaluationCycleId: evaluationCycleId,
      },
    });
    const finalScore =
      partialFinalScore.totalLeader * (partialFinalScore.weightLeader / 100) +
      partialFinalScore.totalAuto * (partialFinalScore.weightAuto / 100) +
      partialFinalScore.totalPair * (partialFinalScore.weightPair / 100);
    if (!userScoreExist) {
      await this.prisma.userScore.create({
        data: {
          evaluatedId: userId,
          evaluationCycleId: evaluationCycleId,
          autoScore: partialFinalScore.totalAuto,
          leaderScore: partialFinalScore.totalLeader,
          pairScore: partialFinalScore.totalPair,
          firstFinalScore: finalScore,
        },
      });
    } else {
      await this.prisma.userScore.update({
        where: { id: userScoreExist.id },
        data: {
          autoScore: partialFinalScore.totalAuto,
          leaderScore: partialFinalScore.totalLeader,
          pairScore: partialFinalScore.totalPair,
          firstFinalScore: finalScore,
        },
      });
    }
  }
}
