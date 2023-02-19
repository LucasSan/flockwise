import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class ScoreService {
  constructor(private readonly prisma: PrismaService) {}

  async generatePartialScore(
    itemCompeteceId: number,
    score: number,
    evaluationType: string,
  ) {
    const itemCompetenceDetail = await this.prisma.itemCompetences.findFirst({
      where: { id: itemCompeteceId },
    });
    if (evaluationType === 'Auto') {
      return (score * itemCompetenceDetail.autoWeight) / 100;
    }
    if (evaluationType === 'Leader') {
      return (score * itemCompetenceDetail.leaderWeight) / 100;
    }
    if (evaluationType === 'Pair') {
      return (score * itemCompetenceDetail.pairsWeight) / 100;
    }
    return 0;
  }

  async generatePartialTotalScore(evaluationCycleId: number, userId: number) {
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
      const evaluationType = await this.prisma.evaluationType.findFirst({
        where: { id: evaluation.evaluationTypeId },
      });

      if (evaluationType.name === 'Auto') {
        totalAuto = await this.sumTotals(evaluation.id);
        weightAuto = evaluationType.weight;
      }
      if (evaluationType.name === 'Leader') {
        totalLeader = await this.sumTotals(evaluation.id);
        weightLeader = evaluationType.weight;
      }
      if (evaluationType.name === 'Pair') {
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

  async sumTotals(evaluationId: number) {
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
}
