import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { User } from '../../users/entities/user.entity';
import { PositionItemDto } from '../dto/update-positions.dto';

export interface MatrixEmployeeRow {
  userId: number;
  name: string;
  image: string | null;
  role: string;
  department: string;
  firstFinalScore: number | null;
  suggestedPerformanceLevel: number | null;
  performanceLevel: number | null;
  potentialLevel: number | null;
}

@Injectable()
export class TalentMatrixRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAllByOrganizationAndCycle(
    organizationId: number,
    evaluationCycleId: number,
  ): Promise<MatrixEmployeeRow[]> {
    const users = await this.prisma.user.findMany({
      where: {
        organizationId,
        isActive: true,
        isExternal: false,
      },
      select: {
        id: true,
        name: true,
        image: true,
        roles: { select: { name: true } },
        Department: { select: { name: true } },
        userScores: {
          where: { evaluationCycleId },
          select: { firstFinalScore: true },
          take: 1,
        },
        talentMatrixPositions: {
          where: { evaluationCycleId },
          select: { performanceLevel: true, potentialLevel: true },
          take: 1,
        },
      },
    });

    // Fetch score ranges for the cycle to determine performance level thresholds
    const scoreRanges = await this.prisma.scoreRangeEvaluationCycle.findMany({
      where: { evaluationCycleId },
      select: { scoreRange: { select: { score: true } } },
    });

    const scores = scoreRanges.map((sr) => sr.scoreRange.score).sort((a, b) => a - b);
    const minScore = scores.length > 0 ? scores[0] : 0;
    const maxScore = scores.length > 0 ? scores[scores.length - 1] : 100;
    const range = maxScore - minScore || 1;
    const low = minScore + range / 3;
    const mid = minScore + (2 * range) / 3;

    return users.map((u) => {
      const score = u.userScores[0]?.firstFinalScore
        ? Number(u.userScores[0].firstFinalScore)
        : null;

      let suggestedPerformanceLevel: number | null = null;
      if (score !== null) {
        if (score <= low) suggestedPerformanceLevel = 1;
        else if (score <= mid) suggestedPerformanceLevel = 2;
        else suggestedPerformanceLevel = 3;
      }

      const saved = u.talentMatrixPositions[0] ?? null;

      return {
        userId: u.id,
        name: u.name,
        image: u.image,
        role: u.roles?.name ?? '',
        department: u.Department?.name ?? '',
        firstFinalScore: score,
        suggestedPerformanceLevel,
        performanceLevel: saved?.performanceLevel ?? null,
        potentialLevel: saved?.potentialLevel ?? null,
      };
    });
  }

  async upsertPositions(positions: PositionItemDto[]): Promise<void> {
    await Promise.all(
      positions.map((p) =>
        this.prisma.talentMatrixPosition.upsert({
          where: {
            userId_evaluationCycleId: {
              userId: p.userId,
              evaluationCycleId: p.evaluationCycleId,
            },
          },
          create: {
            userId: p.userId,
            evaluationCycleId: p.evaluationCycleId,
            performanceLevel: p.performanceLevel,
            potentialLevel: p.potentialLevel,
          },
          update: {
            performanceLevel: p.performanceLevel,
            potentialLevel: p.potentialLevel,
          },
        }),
      ),
    );
  }
}
