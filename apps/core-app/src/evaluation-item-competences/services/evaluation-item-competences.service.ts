import { Injectable } from '@nestjs/common';
import { User } from '../../users/entities/user.entity';
import { EvaluationItemCompetenceDto } from '../dto/evaluation-item-competence.dto';
import {
  EvaluationItemCompetences,
  EvaluationTypeEnum,
  Prisma,
} from '@prisma/client';
import { EvaluationItemCompetencesRepository } from '../repository/evaluation-item-competences.repository';
import { EvaluationsService } from '../../evaluations/services/evaluations.service';
import { EvaluationTypesService } from '../../evaluation-types/services/evaluation-types.service';
import { ScoreService } from '../../score/score.service';

@Injectable()
export class EvaluationItemCompetencesService {
  constructor(
    private readonly evaluationItemCompetencesRepository: EvaluationItemCompetencesRepository,
    private readonly evaluationService: EvaluationsService,
    private readonly evaluationTypesService: EvaluationTypesService,
    private readonly scoreService: ScoreService,
  ) {}
  async createMany(data: Array<EvaluationItemCompetenceDto>) {
    return this.evaluationItemCompetencesRepository.createMany(data);
  }

  async findAll(
    where: Prisma.EvaluationItemCompetencesWhereInput,
  ): Promise<Array<EvaluationItemCompetences>> {
    return this.evaluationItemCompetencesRepository.findAll(where);
  }

  async findOne(
    where: Prisma.EvaluationItemCompetencesWhereUniqueInput,
  ): Promise<EvaluationItemCompetences> {
    return this.evaluationItemCompetencesRepository.findOne(where);
  }

  async update(
    where: Prisma.EvaluationItemCompetencesWhereUniqueInput,
    data: EvaluationItemCompetenceDto,
    user: User,
  ) {
    let evaluationItemCompetence;
    const evaluationItemCompetenceDetail =
      await this.evaluationItemCompetencesRepository.findOne(where);
    const evaluationDetail = await this.evaluationService.findOne({
      id: evaluationItemCompetenceDetail.evaluationId,
    });
    const { evaluationTypeId, evaluationCycleId, userId } = evaluationDetail;
    const evaluationTypeDetail = await this.evaluationTypesService.findOne(
      { id: evaluationTypeId },
      user,
    );
    if (evaluationTypeDetail.name === EvaluationTypeEnum.PAIR) {
      const avgPairScore = await this.getAvgPairScoreByItemCompetenceId(
        evaluationCycleId,
        userId,
        evaluationTypeDetail.id,
        evaluationItemCompetenceDetail.itemCompetenceId,
      );
      data.partialScore = await this.scoreService.generatePartialScore(
        evaluationItemCompetenceDetail.itemCompetenceId,
        avgPairScore,
        evaluationTypeDetail.name,
      );
      const pairEvaluations = await this.evaluationService.findAll({
        evaluationCycleId: evaluationCycleId,
        userId: userId,
        evaluationTypeId: evaluationTypeDetail.id,
      });

      const evaluationItem =
        await this.evaluationItemCompetencesRepository.findAll({
          evaluationId: {
            in: pairEvaluations.map((evaluation) => evaluation.id),
          },
          itemCompetenceId: evaluationItemCompetenceDetail.itemCompetenceId,
        });
      await this.evaluationItemCompetencesRepository.update(where, data);

      evaluationItemCompetence =
        await this.evaluationItemCompetencesRepository.update(
          { id: { in: evaluationItem.map((item) => item.id) } },
          {
            evaluationId: data.evaluationId,
            itemCompetenceId: data.itemCompetenceId,
            partialScore: data.partialScore,
          },
        );
    } else {
      data.partialScore = await this.scoreService.generatePartialScore(
        evaluationItemCompetenceDetail.itemCompetenceId,
        data.scoreRangeId,
        evaluationTypeDetail.name,
      );

      evaluationItemCompetence =
        await this.evaluationItemCompetencesRepository.update(where, data);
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

  async delete(
    where: Prisma.EvaluationItemCompetencesWhereInput,
  ): Promise<void> {
    await this.evaluationItemCompetencesRepository.delete(where);
  }

  async getAvgPairScoreByItemCompetenceId(
    evaluationCycleId: number,
    userId: number,
    evaluationTypeId: number,
    itemCompetenceId: number,
  ): Promise<number> {
    return this.evaluationItemCompetencesRepository.getAvgPairScoreByItemCompetenceId(
      evaluationCycleId,
      userId,
      evaluationTypeId,
      itemCompetenceId,
    );
  }
}
