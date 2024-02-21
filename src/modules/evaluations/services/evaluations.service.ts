import { Injectable } from '@nestjs/common';
import { EvaluationDto } from '../dto/evaluation.dto';
import { Evaluation, Prisma } from '@prisma/client';
import { EvaluationsRepository } from '../repository/evaluations.repository';
import { ItemCompetencesRepository } from '@modules/item-competences/repository/item-competences.repository';
import { UsersRepository } from '@modules/users/repository/users.repository';
import { CompetencesRepository } from '@modules/competences/repository/competences.repository';
import { EvaluationResponseDto } from '../dto/evaluationResponse.dto';
import {
  PaginatedServiceResponse,
  QueryParams,
} from '@common/interfaces/reusable';
import { EvaluationItemCompetencesService } from '@modules/evaluation-item-competences/services/evaluation-item-competences.service';
import { RolesCompetenceRepository } from '@modules/roles-competence/repository/roles-competence.repository';

@Injectable()
export class EvaluationsService {
  constructor(
    private readonly evaluationRepository: EvaluationsRepository,
    private readonly itemCompetencesRepository: ItemCompetencesRepository,
    private readonly evaluationItemCompetencesService: EvaluationItemCompetencesService,
    private readonly usersRepository: UsersRepository,
    private readonly competencesRepository: CompetencesRepository,
    private readonly rolesCompetencesRepository: RolesCompetenceRepository,
  ) {}
  async create(data: EvaluationDto): Promise<Evaluation> {
    const evaluation = await this.evaluationRepository.create(data);

    const user = await this.usersRepository.findOne({ id: data.userId });

    // Get all competences by user id.
    const competencesByRoleId = await this.rolesCompetencesRepository.findAll({
      roleId: user.roleId,
    });

    // const competencesByUserIdData: PaginationResponse<CompetenceResponseDto> = {
    //   data: competencesByUserId.data,
    //   total: competencesByUserId.total,
    // };

    // const competencesByRoleId = await this.competencesRepository.findAll({
    //   roleId: user.roleId,
    // });

    const model = [];
    for (const competence of competencesByRoleId.data) {
      // Get all item competences by competence id.
      const itemCompetenceByCompetenceId =
        await this.itemCompetencesRepository.findAll({
          competenceId: competence.id,
        });

      for (const itemCompetence of itemCompetenceByCompetenceId.data) {
        model.push({
          evaluationId: evaluation.id,
          itemCompetenceId: itemCompetence.id,
        });
      }
    }

    await this.evaluationItemCompetencesService.createMany(model);
    return evaluation;
  }

  async findAll(
    where: Prisma.EvaluationWhereInput,
    queryParams?: QueryParams,
  ): Promise<PaginatedServiceResponse<EvaluationResponseDto>> {
    const result = await this.evaluationRepository.findAll(where, queryParams);
    queryParams?.pagination.setTotal(result.total);
    const dataFormated = result.data.map(this.formatEvaluation);
    return {
      data: dataFormated || [],
      total: result.total,
    };
  }

  async findFeedbackList(
    where: Prisma.UserScoreWhereInput,
    queryParams?: QueryParams,
  ) {
    const result = await this.evaluationRepository.findFeedbackList(
      where,
      queryParams,
    );
    queryParams?.pagination.setTotal(result.total);
    // const dataFormated = result.data.map(this.formatEvaluation);
    return {
      data: result.data || [],
      total: result.total,
    };
  }

  async findOne(
    where: Prisma.EvaluationWhereUniqueInput,
  ): Promise<EvaluationResponseDto> {
    const result = await this.evaluationRepository.findOne(where);
    return this.formatEvaluation(result);
  }

  async findItemCompetencesByEvaluationId(
    where: Prisma.EvaluationWhereUniqueInput,
  ) {
    return this.evaluationItemCompetencesService.findAll({
      evaluationId: where.id,
    });
  }

  async update(
    where: Prisma.EvaluationWhereUniqueInput,
    data: EvaluationDto,
  ): Promise<Evaluation> {
    return this.evaluationRepository.update(where, data);
  }

  async delete(where: Prisma.EvaluationWhereUniqueInput): Promise<void> {
    await this.evaluationRepository.delete(where);
    await this.evaluationItemCompetencesService.delete({
      evaluationId: where.id,
    });
  }

  formatEvaluation(element) {
    if (!element) return null;
    let result = [];
    result = [];
    for (let j = 0; j < element.evaluationItemCompetences.length; j++) {
      const itemCompetenceModel = element.evaluationItemCompetences[j];
      const competenceModel = itemCompetenceModel.itemCompetence.competence;
      const scoreRangeModel = itemCompetenceModel.scoreRange;
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { competence, ...rest } = itemCompetenceModel;
      const { itemCompetence } = rest;
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { competence: excludeCompetenceModel, ...restItemCompetence } =
        itemCompetence;
      competenceModel.itemCompetences = [
        {
          ...restItemCompetence,
          score: scoreRangeModel,
        },
      ];

      const indexResult = result.findIndex(
        (item) => item.id === competenceModel.id,
      );
      if (indexResult !== -1) {
        result[indexResult].itemCompetences.push({
          ...restItemCompetence,
          score: scoreRangeModel,
        });
      } else {
        result.push(competenceModel);
      }
    }
    delete element.evaluationItemCompetences;
    element.competence = result;
    return element;
  }
}
