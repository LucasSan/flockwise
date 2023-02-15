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
    return 0;
  }

  async generatePartialTotalScore(evaluationId: number) {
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
