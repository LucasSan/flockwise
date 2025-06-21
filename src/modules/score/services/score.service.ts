import { Injectable } from '@nestjs/common';
import { EvaluationTypeEnum } from '@prisma/client';
import { ScoreRepository } from '../repository/score.repository';

@Injectable()
export class ScoreService {
  constructor(private readonly scoreRepository: ScoreRepository) {}

  async generatePartialScore(
    itemCompeteceId: number,
    scoreRangeId: number,
    evaluationType: EvaluationTypeEnum,
  ): Promise<{ partialScore: number }> {
    const scoreRange = await this.scoreRepository.findScoreRange(scoreRangeId);
    const itemCompetenceDetail =
      await this.scoreRepository.findItemCompetence(itemCompeteceId);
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
    const evaluations = await this.scoreRepository.findEvaluations(
      evaluationCycleId,
      userId,
    );
    for (const evaluation of evaluations) {
      const evaluationType = await this.scoreRepository.findEvaluationType(
        evaluation.evaluationTypeId,
      );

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
      await this.scoreRepository.findEvaluationItemCompetences(evaluationId);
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
    const userScoreExist = await this.scoreRepository.findUserScore(
      userId,
      evaluationCycleId,
    );
    const finalScore =
      partialFinalScore.totalLeader * (partialFinalScore.weightLeader / 100) +
      partialFinalScore.totalAuto * (partialFinalScore.weightAuto / 100) +
      partialFinalScore.totalPair * (partialFinalScore.weightPair / 100);
    if (!userScoreExist) {
      await this.scoreRepository.createUserScore({
        evaluatedId: userId,
        evaluationCycleId: evaluationCycleId,
        autoScore: partialFinalScore.totalAuto,
        leaderScore: partialFinalScore.totalLeader,
        pairScore: partialFinalScore.totalPair,
        firstFinalScore: finalScore,
      });
    } else {
      await this.scoreRepository.updateUserScore(userScoreExist.id, {
        autoScore: partialFinalScore.totalAuto,
        leaderScore: partialFinalScore.totalLeader,
        pairScore: partialFinalScore.totalPair,
        firstFinalScore: finalScore,
      });
    }
  }
}
