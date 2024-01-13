import { Injectable } from '@nestjs/common';
import { EvaluationItemCompetenceDto } from '../dto/evaluation-item-competence.dto';
import { EvaluationTypeEnum, Prisma } from '@prisma/client';
import { EvaluationItemCompetencesRepository } from '../repository/evaluation-item-competences.repository';
import { ScoreService } from '@modules/score/score.service';
import { EvaluationTypesRepository } from '@modules/evaluation-types/repository/evaluation-type.repository';
import { User } from '@modules/users/entities/user.entity';
import { IEvaluationItemCompetence } from '../interfaces/evaluation-item-competence.interface';
import { EvaluationsService } from '@modules/evaluations/services/evaluations.service';
import { EvaluationResponseDto } from '@modules/evaluations/dto/evaluationResponse.dto';
import {
  PaginatedServiceResponse,
  QueryParams,
} from '@common/interfaces/reusable';

@Injectable()
export class EvaluationItemCompetencesService {
  constructor(
    private readonly evaluationItemCompetencesRepository: EvaluationItemCompetencesRepository,
    private readonly evaluationService: EvaluationsService,
    private readonly evaluationTypesRepository: EvaluationTypesRepository,
    private readonly scoreService: ScoreService,
  ) {}
  async createMany(data: Array<EvaluationItemCompetenceDto>) {
    return this.evaluationItemCompetencesRepository.createMany(data);
  }

  async findAll(
    where: Prisma.EvaluationItemCompetencesWhereInput,
    queryParams?: QueryParams,
  ) {
    const evaluations: PaginatedServiceResponse<EvaluationResponseDto> =
      await this.evaluationService.findAll({});
    where.evaluationId = {
      in: evaluations.data.map((evaluation) => evaluation.id),
    };
    const items = await this.evaluationItemCompetencesRepository.findAll(
      where,
      queryParams,
    );
    const data = evaluations.data.map((evaluation) => {
      const itemsCompetence = items.data.filter(
        (item) => item.evaluationId === evaluation.id,
      );
      return this.formatEvaluationItemCompetence(evaluation, itemsCompetence);
    });
    console.log('data: ', data);
    return {
      data,
      total: data.length,
    };
  }

  async findOne(where: Prisma.EvaluationItemCompetencesWhereUniqueInput) {
    return this.evaluationItemCompetencesRepository.findOne(where);
  }

  async update(
    where: Prisma.EvaluationItemCompetencesWhereUniqueInput,
    data: IEvaluationItemCompetence,
    user: User,
  ) {
    let evaluationItemCompetence;
    const evaluationItemCompetenceDetail =
      await this.evaluationItemCompetencesRepository.findOne(where);
    const evaluationDetail = await this.evaluationService.findOne({
      id: evaluationItemCompetenceDetail.evaluationId,
    });
    const {
      evaluationType,
      evaluationCycle,
      user: userEvaluated,
    } = evaluationDetail;
    const evaluationTypeDetail = await this.evaluationTypesRepository.findOne(
      { id: evaluationType.id },
      user,
    );
    if (evaluationTypeDetail.name === EvaluationTypeEnum.PAIR) {
      const avgPairScore = await this.getAvgPairScoreByItemCompetenceId(
        evaluationCycle.id,
        userEvaluated.id,
        evaluationTypeDetail.id,
        evaluationItemCompetenceDetail.itemCompetenceId,
      );
      data.partialScore = await this.scoreService.generatePartialScore(
        evaluationItemCompetenceDetail.itemCompetenceId,
        avgPairScore,
        evaluationTypeDetail.name,
      );
      const pairEvaluations = await this.evaluationService.findAll({
        evaluationCycleId: evaluationCycle.id,
        userId: userEvaluated.id,
        evaluationTypeId: evaluationTypeDetail.id,
      });

      const evaluationItem =
        await this.evaluationItemCompetencesRepository.findAll({
          evaluationId: {
            in: pairEvaluations.data.map((evaluation) => evaluation.id),
          },
          itemCompetenceId: evaluationItemCompetenceDetail.itemCompetenceId,
        });
      await this.evaluationItemCompetencesRepository.update(where, data);

      evaluationItemCompetence =
        await this.evaluationItemCompetencesRepository.update(
          { id: { in: evaluationItem.data.map((item) => item.id) } },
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
      evaluationCycle.id,
      userEvaluated.id,
    );
    await this.scoreService.generateFinalScorePerEvaluationType(
      evaluationCycle.id,
      userEvaluated.id,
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

  formatEvaluationItemCompetence(evaluation: EvaluationResponseDto, item) {
    for (let i = 0; i < evaluation.competence.length; i++) {
      for (
        let j = 0;
        j < evaluation.competence[i].itemCompetences.length;
        j++
      ) {
        const itemCompetence = evaluation.competence[i].itemCompetences[j];
        const itemCompetenceDetail = item.find(
          (item) => item.itemCompetenceId === itemCompetence.id,
        );
        if (!itemCompetenceDetail) continue;
        itemCompetence.partialScore = itemCompetenceDetail.partialScore;
        itemCompetence.score = itemCompetenceDetail.scoreRange;
      }
    }
    return evaluation;
  }
}
