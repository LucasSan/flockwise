import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { ScoreService } from '../score/score.service';
import { CreateEvaluationItemCompetenceDto } from './dto/create-evaluation-item-competence.dto';
import { UpdateEvaluationItemCompetenceDto } from './dto/update-evaluation-item-competence.dto';

@Injectable()
export class EvaluationItemCompetencesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly scoreService: ScoreService,
  ) {}
  async create(
    createEvaluationItemCompetenceDto: CreateEvaluationItemCompetenceDto,
  ) {
    const evaluationDetail = await this.prisma.evaluation.findFirst({
      where: { id: createEvaluationItemCompetenceDto.evaluationId },
    });
    const evaluationTypeDetail = await this.prisma.evaluationType.findFirst({
      where: { id: evaluationDetail.evaluationTypeId },
    });
    if (evaluationTypeDetail.name === 'Pair') {
      const avgPairScore = await this.getAvgPairScoreByItemCompetenceId(
        evaluationDetail.evaluationCycleId,
        evaluationDetail.userId,
        evaluationTypeDetail.id,
        createEvaluationItemCompetenceDto.itemCompetenceId,
      );
      createEvaluationItemCompetenceDto.partialScore =
        await this.scoreService.generatePartialScore(
          createEvaluationItemCompetenceDto.itemCompetenceId,
          avgPairScore,
          evaluationTypeDetail.name,
        );
    } else {
      createEvaluationItemCompetenceDto.partialScore =
        await this.scoreService.generatePartialScore(
          createEvaluationItemCompetenceDto.itemCompetenceId,
          createEvaluationItemCompetenceDto.score,
          evaluationTypeDetail.name,
        );
    }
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

  async findByEvaluationId(id: number) {
    const evaluationItemCompetence =
      await this.prisma.evaluationItemCompetences.findMany({
        where: { evaluationId: id },
      });
    return evaluationItemCompetence;
  }

  async update(
    id: number,
    updateEvaluationItemCompetenceDto: UpdateEvaluationItemCompetenceDto,
  ) {
    let evaluationItemCompetence;
    const evaluationItemCompetenceDetail =
      await this.prisma.evaluationItemCompetences.findFirst({
        where: { id },
      });
    const evaluationDetail = await this.prisma.evaluation.findFirst({
      where: { id: evaluationItemCompetenceDetail.evaluationId },
    });
    const evaluationTypeDetail = await this.prisma.evaluationType.findFirst({
      where: { id: evaluationDetail.evaluationTypeId },
    });
    if (evaluationTypeDetail.name === 'Pair') {
      const avgPairScore = await this.getAvgPairScoreByItemCompetenceId(
        evaluationDetail.evaluationCycleId,
        evaluationDetail.userId,
        evaluationTypeDetail.id,
        evaluationItemCompetenceDetail.itemCompetenceId,
      );
      updateEvaluationItemCompetenceDto.partialScore =
        await this.scoreService.generatePartialScore(
          evaluationItemCompetenceDetail.itemCompetenceId,
          avgPairScore,
          evaluationTypeDetail.name,
        );
      const pairEvaluations = await this.prisma.evaluation.findMany({
        where: {
          evaluationCycleId: evaluationDetail.evaluationCycleId,
          userId: evaluationDetail.userId,
          evaluationTypeId: evaluationTypeDetail.id,
        },
      });

      const evaluationItem =
        await this.prisma.evaluationItemCompetences.findMany({
          where: {
            evaluationId: {
              in: pairEvaluations.map((evaluation) => evaluation.id),
            },
            itemCompetenceId: evaluationItemCompetenceDetail.itemCompetenceId,
          },
        });
      await this.prisma.evaluationItemCompetences.update({
        where: { id },
        data: updateEvaluationItemCompetenceDto,
      });

      evaluationItemCompetence =
        await this.prisma.evaluationItemCompetences.updateMany({
          where: {
            id: { in: evaluationItem.map((item) => item.id) },
          },
          data: {
            partialScore: updateEvaluationItemCompetenceDto.partialScore,
          },
        });
    } else {
      updateEvaluationItemCompetenceDto.partialScore =
        await this.scoreService.generatePartialScore(
          evaluationItemCompetenceDetail.itemCompetenceId,
          updateEvaluationItemCompetenceDto.score,
          evaluationTypeDetail.name,
        );

      evaluationItemCompetence =
        await this.prisma.evaluationItemCompetences.update({
          where: { id },
          data: updateEvaluationItemCompetenceDto,
        });
    }

    const partialFinalScore = await this.scoreService.generatePartialTotalScore(
      evaluationDetail.evaluationCycleId,
      evaluationDetail.userId,
    );
    await this.generateFinalScorePerEvaluationType(
      evaluationDetail.userId,
      evaluationDetail.evaluationCycleId,
      partialFinalScore,
    );
    return evaluationItemCompetence;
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

  async getAvgPairScoreByItemCompetenceId(
    evaluationCycleId: number,
    userId: number,
    evaluationTypeId: number,
    itemCompetenceId: number,
  ) {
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
        sumPairScore += evaluationItemCompetenceDetail.score;
      }
    }
    return sumPairScore / pairEvaluationDetail.length;
  }

  async generateFinalScorePerEvaluationType(
    userId: number,
    evaluationCycleId: number,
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
