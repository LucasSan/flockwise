import { Injectable } from '@nestjs/common';
import { EvaluationDto } from '../dto/evaluation.dto';
import { Evaluation, EvaluationItemCompetences, Prisma } from '@prisma/client';
import { EvaluationsRepository } from '../repository/evaluations.repository';
import { ItemCompetencesRepository } from '@modules/item-competences/repository/item-competences.repository';
import { EvaluationItemCompetencesRepository } from '@modules/evaluation-item-competences/repository/evaluation-item-competences.repository';
import { EvaluationResponseDto } from '../dto/evaluationResponse.dto';
import { UsersRepository } from '@modules/users/repository/users.repository';
import { CompetencesRepository } from '@modules/competences/repository/competences.repository';

@Injectable()
export class EvaluationsService {
  constructor(
    private readonly evaluationRepository: EvaluationsRepository,
    private readonly itemCompetencesRepository: ItemCompetencesRepository,
    private readonly evaluationItemCompetencesRepository: EvaluationItemCompetencesRepository,
    private readonly usersRepository: UsersRepository,
    private readonly competencesRepository: CompetencesRepository,
  ) {}
  async create(data: EvaluationDto): Promise<Evaluation> {
    const evaluation = await this.evaluationRepository.create(data);

    const user = await this.usersRepository.findOne({ id: data.userId });

    // Get all competences by user id.
    const competencesByRoleId = await this.competencesRepository.findAll({
      roleId: user.roleId,
    });

    const model = [];
    for (const competence of competencesByRoleId) {
      // Get all item competences by competence id.
      const itemCompetenceByCompetenceId =
        await this.itemCompetencesRepository.findAll({
          competenceId: competence.id,
        });

      for (const itemCompetence of itemCompetenceByCompetenceId) {
        model.push({
          evaluationId: evaluation.id,
          itemCompetenceId: itemCompetence.id,
        });
      }
    }

    await this.evaluationItemCompetencesRepository.createMany(model);
    return evaluation;
  }

  async findAll(
    where: Prisma.EvaluationWhereInput,
  ): Promise<Array<EvaluationResponseDto>> {
    return this.evaluationRepository.findAll(where);
  }

  async findOne(
    where: Prisma.EvaluationWhereUniqueInput,
  ): Promise<EvaluationResponseDto | null> {
    return this.evaluationRepository.findOne(where);
  }

  async findItemCompetencesByEvaluationId(
    where: Prisma.EvaluationWhereUniqueInput,
  ): Promise<Array<EvaluationItemCompetences>> {
    return this.evaluationItemCompetencesRepository.findAll({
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
    await this.evaluationItemCompetencesRepository.delete({
      evaluationId: where.id,
    });
  }
}
