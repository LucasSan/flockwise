import { Injectable } from '@nestjs/common';
import { CompetencesService } from '../competences/services/competences.service';
import { EvaluationItemCompetence } from '../evaluation-item-competences/entities/evaluation-item-competence.entity';
import { EvaluationItemCompetencesService } from '../evaluation-item-competences/evaluation-item-competences.service';
import { ItemCompetencesService } from '../item-competences/item-competences.service';
import { PrismaService } from '../prisma.service';
import { UsersService } from '../users/users.service';
import { CreateEvaluationDto } from './dto/create-evaluation.dto';
import { UpdateEvaluationDto } from './dto/update-evaluation.dto';
import { Evaluation, EvaluationItemCompetences } from '@prisma/client';

@Injectable()
export class EvaluationsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly users: UsersService,
    private readonly competences: CompetencesService,
    private readonly itemCompetences: ItemCompetencesService,
    private readonly evaluationItemCompetences: EvaluationItemCompetencesService,
  ) {}
  async create(createEvaluationDto: CreateEvaluationDto): Promise<Evaluation> {
    const evaluation = await this.prisma.evaluation.create({
      data: createEvaluationDto,
    });

    const user = await this.users.findOne(createEvaluationDto.userId);

    // Get all competences by user id.
    // const competencesByRoleId = await this.competences.findCompetenceByRoleId(
    //   user.profileHeader.roleId,
    // );
    const competencesByRoleId = [];

    const model: EvaluationItemCompetence[] = [];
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

  async findAll(): Promise<Array<Evaluation>> {
    const evaluations = await this.prisma.evaluation.findMany();
    return evaluations;
  }

  async findOne(id: number): Promise<Evaluation> {
    const evaluation = await this.prisma.evaluation.findFirst({
      where: { id },
    });
    return evaluation;
  }

  async findItemCompetencesByEvaluationId(
    id: number,
  ): Promise<Array<EvaluationItemCompetences>> {
    const evaluationItemCompetences =
      await this.evaluationItemCompetences.findByEvaluationId(id);
    return evaluationItemCompetences;
  }

  async update(
    id: number,
    updateEvaluationDto: UpdateEvaluationDto,
  ): Promise<Evaluation> {
    const evaluation = await this.prisma.evaluation.update({
      where: { id },
      data: updateEvaluationDto,
    });
    return evaluation;
  }

  async remove(id: number): Promise<Evaluation> {
    const evaluation = await this.prisma.evaluation.delete({
      where: { id },
    });
    await this.evaluationItemCompetences.removeByEvaluationId(id);
    return evaluation;
  }
}
