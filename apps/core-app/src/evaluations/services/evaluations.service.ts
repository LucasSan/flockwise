import { Injectable } from '@nestjs/common';
import { EvaluationItemCompetencesService } from '../../evaluation-item-competences/services/evaluation-item-competences.service';
import { ItemCompetencesService } from '../../item-competences/services/item-competences.service';
import { EvaluationDto } from '../dto/evaluation.dto';
import { Evaluation, EvaluationItemCompetences, Prisma } from '@prisma/client';
import { EvaluationsRepository } from '../repository/evaluations.repository';

@Injectable()
export class EvaluationsService {
  constructor(
    private readonly evaluationRepository: EvaluationsRepository,
    private readonly itemCompetences: ItemCompetencesService,
    private readonly evaluationItemCompetences: EvaluationItemCompetencesService,
  ) {}
  async create(data: EvaluationDto): Promise<Evaluation> {
    const evaluation = await this.evaluationRepository.create(data);

    // const user = await this.users.findOne(createEvaluationDto.userId);

    // Get all competences by user id.
    // const competencesByRoleId = await this.competences.findCompetenceByRoleId(
    //   user.profileHeader.roleId,
    // );
    const competencesByRoleId = [];

    const model = [];
    for (const competence of competencesByRoleId) {
      // Get all item competences by competence id.
      const itemCompetenceByCompetenceId =
        await this.itemCompetences.findItemCompetencesByCompetenceId(
          competence.id,
        );

      for (const itemCompetence of itemCompetenceByCompetenceId) {
        model.push({
          evaluationId: evaluation.id,
          itemCompetenceId: itemCompetence.id,
        });
      }
    }

    await this.evaluationItemCompetences.createMany(model);
    return evaluation;
  }

  async findAll(
    where: Prisma.EvaluationWhereInput,
  ): Promise<Array<Evaluation>> {
    return this.evaluationRepository.findAll(where);
  }

  async findOne(where: Prisma.EvaluationWhereUniqueInput): Promise<Evaluation> {
    return this.evaluationRepository.findOne(where);
  }

  async findItemCompetencesByEvaluationId(
    where: Prisma.EvaluationWhereUniqueInput,
  ): Promise<Array<EvaluationItemCompetences>> {
    return this.evaluationItemCompetences.findAll({ evaluationId: where.id });
  }

  async update(
    where: Prisma.EvaluationWhereUniqueInput,
    data: EvaluationDto,
  ): Promise<Evaluation> {
    return this.evaluationRepository.update(where, data);
  }

  async delete(where: Prisma.EvaluationWhereUniqueInput): Promise<void> {
    await this.evaluationRepository.delete(where);
    await this.evaluationItemCompetences.delete({ evaluationId: where.id });
  }
}
