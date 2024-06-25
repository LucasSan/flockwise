import { Injectable } from '@nestjs/common';
import { EvaluationItemCompetenceDto } from '../dto/evaluation-item-competence.dto';
import { EvaluationTypeEnum, Prisma } from '@prisma/client';
import { EvaluationItemCompetencesRepository } from '../repository/evaluation-item-competences.repository';
import { ScoreService } from '@modules/score/score.service';
import { User } from '@modules/users/entities/user.entity';
import { IEvaluationItemCompetence } from '../interfaces/evaluation-item-competence.interface';
import { QueryParams } from '@common/interfaces/reusable';
import { EvaluationsRepository } from '@modules/evaluations/repository/evaluations.repository';
import { EvaluationTypesRepository } from '@modules/evaluation-types/repository/evaluation-type.repository';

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
    user: User,
    queryParams?: QueryParams,
  ) {
    const evaluations = await this.evaluationRepository.findAll({}, user);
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
    return {
      data,
      total: data.length,
    };
  }

  async findOne(where: Prisma.EvaluationItemCompetencesWhereUniqueInput) {
    return this.evaluationItemCompetencesRepository.findOne(where);
  }

  async update(
    where: Prisma.EvaluationItemCompetencesWhereInput,
    data: IEvaluationItemCompetence,
    user: User,
  ) {
    let evaluationItemCompetence;
    const evaluationItemCompetenceDetail =
      await this.evaluationItemCompetencesRepository.findOne(where);
    const evaluationDetail = await this.evaluationRepository.findOne({
      id: evaluationItemCompetenceDetail.evaluationId,
    });
    const {
      evaluationType,
      evaluationCycle,
      user: userEvaluated,
    } = evaluationDetail;

    // TODO: Fazer isso fora do loop que ta no controller
    await this.getEvaluationTypesWeights(
      userEvaluated.id,
      evaluationCycle.id,
      user,
      evaluationType.name as EvaluationTypeEnum,
    );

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
      const generatePartialScore = await this.scoreService.generatePartialScore(
        evaluationItemCompetenceDetail.itemCompetenceId,
        avgPairScore,
        evaluationTypeDetail.name,
      );
      data.partialScore = generatePartialScore.partialScore;
      const pairEvaluations = await this.evaluationRepository.findAll(
        {
          evaluationCycleId: evaluationCycle.id,
          userId: userEvaluated.id,
          evaluationTypeId: evaluationTypeDetail.id,
        },
        user,
      );
      const evaluationItem =
        await this.evaluationItemCompetencesRepository.findAll({
          evaluationId: {
            in: pairEvaluations.data.map((evaluation) => evaluation.id),
          },
          itemCompetenceId: evaluationItemCompetenceDetail.itemCompetenceId,
        });
      // await this.evaluationItemCompetencesRepository.update(where, data);
      evaluationItemCompetence =
        await this.evaluationItemCompetencesRepository.update(
          { id: { in: evaluationItem.data.map((item) => item.id) } },
          {
            partialScore: data.partialScore,
            // TODO: Add finalItemCompetenceScore when Pairs, need to update getEvaluationTypesWeights
          },
        );
    } else {
      const generatePartialScore = await this.scoreService.generatePartialScore(
        evaluationItemCompetenceDetail.itemCompetenceId,
        data.scoreRangeId,
        evaluationTypeDetail.name,
      );
      data.partialScore = generatePartialScore.partialScore;
      delete data.evaluationId;
      delete data.itemCompetenceId;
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

  async getEvaluationTypesWeights(
    userEvaluatedId: number,
    evaluationCycleId: number,
    user: User,
    evaluationType: EvaluationTypeEnum,
  ) {
    const evaluationDetail = await this.evaluationRepository.findAll(
      {
        userId: userEvaluatedId,
        evaluationCycleId,
      },
      user,
    );

    const evaluationTypes = await this.evaluationTypesRepository.findAll(user);
    const existsPairEvaluation = evaluationDetail.data.some(
      (item) => item.evaluationType.name === EvaluationTypeEnum.PAIR,
    );
    const autoWeight = evaluationTypes.data.find(
      (item) => item.name === EvaluationTypeEnum.AUTO,
    ).weight;
    const leaderWeight = evaluationTypes.data.find(
      (item) => item.name === EvaluationTypeEnum.LEADER,
    ).weight;
    const pairWeight = evaluationTypes.data.find(
      (item) => item.name === EvaluationTypeEnum.PAIR,
    ).weight;

    const arrayAuto = evaluationDetail.data.find(
      (item) => item.evaluationType.name === evaluationType,
    );
    const arrayLeader = evaluationDetail.data.find(
      (item) => item.evaluationType.name === EvaluationTypeEnum.LEADER,
    );

    for (const item of arrayAuto.evaluationItemCompetences) {
      let score = 0;
      if (arrayLeader) {
        const itemCompetenceLeader = arrayLeader.evaluationItemCompetences.find(
          (data) => data.itemCompetence.id === item.itemCompetence.id,
        );
        score =
          (((item?.scoreRange?.score || 0) * autoWeight) / 100 +
            ((itemCompetenceLeader?.scoreRange?.score || 0) * leaderWeight) /
              100) /
          (autoWeight / 100 + leaderWeight / 100);
      } else {
        score =
          ((item?.scoreRange?.score || 0) * autoWeight) /
          100 /
          (autoWeight / 100);
      }

      await this.evaluationItemCompetencesRepository.update(
        {
          itemCompetenceId: item.itemCompetence.id,
        },
        {
          finalScorePerItemCompetence: score,
        },
      );
    }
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

  formatEvaluationItemCompetence(evaluation, item) {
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
