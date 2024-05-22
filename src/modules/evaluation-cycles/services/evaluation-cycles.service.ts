import { Injectable } from '@nestjs/common';
import { User } from '../../users/entities/user.entity';
import { EvaluationCycleDto } from '../dto/evaluation-cycle.dto';
import { Evaluation, EvaluationCycle, Prisma } from '@prisma/client';
import { EvaluationCyclesRepository } from '../repository/evaluation-cycle.repository';
import { EvaluationCycleResponseDto } from '../dto/evaluation-cycleResponse.dto';
import {
  PaginatedServiceResponse,
  QueryParams,
} from '@common/interfaces/reusable';

@Injectable()
export class EvaluationCyclesService {
  constructor(
    private readonly evaluationCycleRepository: EvaluationCyclesRepository,
  ) {}

  async create(data: EvaluationCycleDto, user: User): Promise<EvaluationCycle> {
    return this.evaluationCycleRepository.create(data, user);
  }

  async findAll(
    user: User,
    queryParams?: QueryParams,
  ): Promise<PaginatedServiceResponse<EvaluationCycleResponseDto>> {
    return this.evaluationCycleRepository.findAll(user, queryParams);
  }

  async findOne(
    where: Prisma.EvaluationCycleWhereUniqueInput,
    user: User,
  ): Promise<EvaluationCycleResponseDto | null> {
    return this.evaluationCycleRepository.findOne(where, user);
  }

  async update(
    where: Prisma.EvaluationCycleWhereUniqueInput,
    data: EvaluationCycleDto,
  ): Promise<EvaluationCycle> {
    return this.evaluationCycleRepository.update(where, data);
  }

  async delete(where: Prisma.EvaluationCycleWhereUniqueInput): Promise<void> {
    await this.evaluationCycleRepository.delete(where);
  }

  async findEvaluationsByEvaluationCycleId(
    where: Prisma.EvaluationCycleWhereUniqueInput,
    user: User,
  ): Promise<Array<Evaluation>> {
    return this.evaluationCycleRepository.findEvaluationsByEvaluationCycleId(
      where,
      user,
    );
  }

  async getStats(where: Prisma.EvaluationCycleWhereInput, user: User) {
    return this.evaluationCycleRepository.getStats(where, user);
  }
}
