import { Injectable } from '@nestjs/common';
import { EvaluationTypesService } from '../evaluation-types/evaluation-types.service';
import { PrismaService } from '../prisma.service';
import { ScoreService } from '../score/score.service';
import { User } from '../users/entities/user.entity';
import { CreateEvaluationItemCompetenceDto } from './dto/create-evaluation-item-competence.dto';
import { UpdateEvaluationItemCompetenceDto } from './dto/update-evaluation-item-competence.dto';
import { EvaluationItemCompetences } from '@prisma/client';

@Injectable()
export class EvaluationItemCompetencesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly scoreService: ScoreService,
    private readonly evaluationTypesService: EvaluationTypesService,
  ) {}
  async createMany(
    createEvaluationItemCompetenceDto: CreateEvaluationItemCompetenceDto[],
  ) {
    const evaluationItemCompetence =
      await this.prisma.evaluationItemCompetences.createMany({
        data: createEvaluationItemCompetenceDto,
      });
    return evaluationItemCompetence;
  }

  async findAll(): Promise<Array<EvaluationItemCompetences>> {
    const evaluationItemCompetences =
      await this.prisma.evaluationItemCompetences.findMany();
    return evaluationItemCompetences;
  }

  async findOne(id: number): Promise<EvaluationItemCompetences> {
    const evaluationItemCompetence =
      await this.prisma.evaluationItemCompetences.findFirst({
        where: { id },
      });
    return evaluationItemCompetence;
  }

  async findByEvaluationId(
    id: number,
  ): Promise<Array<EvaluationItemCompetences>> {
    const evaluationItemCompetence =
      await this.prisma.evaluationItemCompetences.findMany({
        where: { evaluationId: id },
      });
    return evaluationItemCompetence;
  }

  async update(
    id: number,
    updateEvaluationItemCompetenceDto: UpdateEvaluationItemCompetenceDto,
    user: User,
  ) {
    let evaluationItemCompetence;
    const evaluationItemCompetenceDetail =
      await this.prisma.evaluationItemCompetences.findFirst({
        where: { id },
      });
    const evaluationDetail = await this.prisma.evaluation.findFirst({
      where: { id: evaluationItemCompetenceDetail.evaluationId },
    });
    const { evaluationTypeId, evaluationCycleId, userId } = evaluationDetail;
    const evaluationTypeDetail = await this.evaluationTypesService.findOne(
      evaluationTypeId,
      user,
    );
    if (evaluationTypeDetail.name === 'Pair') {
      const avgPairScore = await this.getAvgPairScoreByItemCompetenceId(
        evaluationCycleId,
        userId,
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
          evaluationCycleId: evaluationCycleId,
          userId: userId,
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
          updateEvaluationItemCompetenceDto.scoreRangeId,
          evaluationTypeDetail.name,
        );

      evaluationItemCompetence =
        await this.prisma.evaluationItemCompetences.update({
          where: { id },
          data: updateEvaluationItemCompetenceDto,
        });
    }

    const partialFinalScore = await this.scoreService.generatePartialTotalScore(
      evaluationCycleId,
      userId,
    );
    await this.scoreService.generateFinalScorePerEvaluationType(
      evaluationCycleId,
      userId,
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

  async remove(id: number): Promise<EvaluationItemCompetences> {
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
