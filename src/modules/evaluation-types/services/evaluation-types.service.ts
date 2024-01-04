import { Injectable } from '@nestjs/common';
import { User } from '../../users/entities/user.entity';
import { EvaluationTypeDto } from '../dto/evaluation-type.dto';
import { EvaluationType, Prisma } from '@prisma/client';
import { EvaluationTypesRepository } from '../repository/evaluation-type.repository';
import { EvaluationTypeResponseDto } from '../dto/evaluation-typeResponse.dto';
import {
  PaginatedServiceResponse,
  QueryParams,
} from '@common/interfaces/reusable';

@Injectable()
export class EvaluationTypesService {
  constructor(
    private readonly evaluationTypesRepository: EvaluationTypesRepository,
  ) {}
  async create(data: EvaluationTypeDto, user: User): Promise<EvaluationType> {
    return this.evaluationTypesRepository.create(data, user);
  }

  async findAll(
    user: User,
    queryParams?: QueryParams,
  ): Promise<PaginatedServiceResponse<EvaluationTypeResponseDto>> {
    return this.evaluationTypesRepository.findAll(user, queryParams);
  }

  async findOne(
    where: Prisma.EvaluationTypeWhereUniqueInput,
    user: User,
  ): Promise<EvaluationTypeResponseDto> {
    return this.evaluationTypesRepository.findOne(where, user);
  }

  async update(
    where: Prisma.EvaluationTypeWhereUniqueInput,
    data: EvaluationTypeDto,
    user: User,
  ): Promise<EvaluationType> {
    return this.evaluationTypesRepository.update(where, data, user);
  }

  async delete(
    where: Prisma.EvaluationTypeWhereUniqueInput,
    user: User,
  ): Promise<void> {
    await this.evaluationTypesRepository.delete(where, user);
  }
}
