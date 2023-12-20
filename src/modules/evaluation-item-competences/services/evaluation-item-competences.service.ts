import { Injectable } from '@nestjs/common';
import { EvaluationItemCompetenceDto } from '../dto/evaluation-item-competence.dto';
import {
  EvaluationItemCompetences,
  EvaluationTypeEnum,
  Prisma,
} from '@prisma/client';
import { EvaluationItemCompetencesRepository } from '../repository/evaluation-item-competences.repository';
import { EvaluationsRepository } from '@modules/evaluations/repository/evaluations.repository';
import { ScoreService } from '@modules/score/score.service';
import { EvaluationTypesRepository } from '@modules/evaluation-types/repository/evaluation-type.repository';
import { User } from '@modules/users/entities/user.entity';
import { IEvaluationItemCompetence } from '../interfaces/evaluation-item-competence.interface';

@Injectable()
export class EvaluationItemCompetencesService {
  constructor(
    private readonly evaluationItemCompetencesRepository: EvaluationItemCompetencesRepository,
    private readonly evaluationRepository: EvaluationsRepository,
    private readonly evaluationTypesRepository: EvaluationTypesRepository,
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
    data: IEvaluationItemCompetence,
    user: User,
  ) {
    let evaluationItemCompetence;
    const evaluationItemCompetenceDetail =
      await this.evaluationItemCompetencesRepository.findOne(where);
    const evaluationDetail = await this.evaluationRepository.findOne({
      id: evaluationItemCompetenceDetail.evaluationId,
    });
    const { evaluationTypeId, evaluationCycleId, userId } = evaluationDetail;
    const evaluationTypeDetail = await this.evaluationTypesRepository.findOne(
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
      const pairEvaluations = await this.evaluationRepository.findAll({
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
