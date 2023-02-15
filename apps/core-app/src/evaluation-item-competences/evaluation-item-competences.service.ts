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
    createEvaluationItemCompetenceDto.partialScore =
      await this.scoreService.generatePartialScore(
        createEvaluationItemCompetenceDto.itemCompetenceId,
        createEvaluationItemCompetenceDto.score,
        evaluationTypeDetail.name,
      );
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
    updateEvaluationItemCompetenceDto.partialScore =
      await this.scoreService.generatePartialScore(
        evaluationItemCompetenceDetail.itemCompetenceId,
        updateEvaluationItemCompetenceDto.score,
        evaluationTypeDetail.name,
      );
    const evaluationItemCompetence =
      await this.prisma.evaluationItemCompetences.update({
        where: { id },
        data: updateEvaluationItemCompetenceDto,
      });
    const partialFinalScore = await this.scoreService.generatePartialTotalScore(
      evaluationDetail.id,
    );
    const userScoreExist = await this.prisma.userScore.findFirst({
      where: {
        evaluatedId: evaluationDetail.userId,
        evaluationCycleId: evaluationDetail.evaluationCycleId,
      },
    });
    if (!userScoreExist) {
      await this.prisma.userScore.create({
        data: {
          evaluatedId: evaluationDetail.userId,
          evaluationCycleId: evaluationDetail.evaluationCycleId,
          autoScore: partialFinalScore,
        },
      });
    } else {
      await this.prisma.userScore.update({
        where: { id: userScoreExist.id },
        data: {
          autoScore: partialFinalScore,
        },
      });
    }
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
}
