import { Injectable } from '@nestjs/common';
import { DevelopmentPlanDto } from '../dto/development-plan.dto';
import { Prisma, UserIDP } from '@prisma/client';
import { DevelopmentPlanRepository } from '../repository/development-plan.repository';
import { DevelopmentPlanResponseDto } from '../dto/development-planResponse.dto';
import {
  PaginatedServiceResponse,
  QueryParams,
} from '@common/interfaces/reusable';

@Injectable()
export class DevelopmentPlanService {
  constructor(
    private readonly developmentPlanRepository: DevelopmentPlanRepository,
  ) {}
  async create(data: DevelopmentPlanDto): Promise<UserIDP> {
    return this.developmentPlanRepository.create(data);
  }

  async findAll(
    where: Prisma.UserIDPWhereInput,
    queryParams?: QueryParams,
  ): Promise<PaginatedServiceResponse<DevelopmentPlanResponseDto>> {
    return this.developmentPlanRepository.findAll(where, queryParams);
  }

  async findOne(
    where: Prisma.UserIDPWhereUniqueInput,
  ): Promise<DevelopmentPlanResponseDto | null> {
    return this.developmentPlanRepository.findOne(where);
  }

  async update(
    where: Prisma.UserIDPWhereUniqueInput,
    data: DevelopmentPlanDto,
  ): Promise<UserIDP> {
    return this.developmentPlanRepository.update(where, data);
  }

  async delete(where: Prisma.UserIDPWhereUniqueInput): Promise<void> {
    await this.developmentPlanRepository.delete(where);
  }
}
