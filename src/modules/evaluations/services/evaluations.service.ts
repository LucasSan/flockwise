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
import { formatEvaluation } from './mapper';
import { User } from '@modules/users/entities/user.entity';
import { MailerService } from '@modules/mailer/services/mailer.service';

@Injectable()
export class EvaluationsService {
  constructor(
    private readonly evaluationRepository: EvaluationsRepository,
    private readonly itemCompetencesRepository: ItemCompetencesRepository,
    private readonly evaluationItemCompetencesService: EvaluationItemCompetencesService,
    private readonly usersRepository: UsersRepository,
    private readonly competencesRepository: CompetencesRepository,
    private readonly rolesCompetencesRepository: RolesCompetenceRepository,
    private readonly mailerService: MailerService,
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
    await this.mailerService.sendMail({
      subject: 'You have a new evaluation',
      recipients: [
        {
          address: user.email,
          name: user.name,
        },
      ],
      html: `Hi ${user.name},<br /> You have a new evaluation. Check this out on Skills Evo.`,
    });
    return evaluation;
  }

  async findAll(
    where: Prisma.EvaluationWhereInput,
    user: User,
    queryParams?: QueryParams,
  ): Promise<PaginatedServiceResponse<EvaluationResponseDto>> {
    const result = await this.evaluationRepository.findAll(
      where,
      user,
      queryParams,
    );
    queryParams?.pagination.setTotal(result.total);
    const dataFormated = result.data.map(formatEvaluation);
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
    return {
      data: result.data || [],
      total: result.total,
    };
  }

  async findFeedbackByEvaluatedId(
    where: Prisma.UserScoreWhereInput,
    user: User,
    queryParams?: QueryParams,
  ) {
    const result = await this.evaluationRepository.findFeedbackByEvaluatedId(
      where,
      user,
      queryParams,
    );
    queryParams?.pagination.setTotal(result.total);
    return {
      data: result.data || [],
      total: result.total,
    };
  }

  async findOne(
    where: Prisma.EvaluationWhereUniqueInput,
  ): Promise<EvaluationResponseDto> {
    const result = await this.evaluationRepository.findOne(where);
    return formatEvaluation(result);
  }

  async findItemCompetencesByEvaluationId(
    where: Prisma.EvaluationWhereUniqueInput,
    user: User,
  ) {
    return this.evaluationItemCompetencesService.findAll(
      {
        evaluationId: where.id,
      },
      user,
    );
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
}
