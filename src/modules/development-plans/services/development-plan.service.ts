import { Injectable } from '@nestjs/common';
import { DevelopmentPlanDto } from '../dto/development-plan.dto';
import { IDPStatusEnum, Prisma, UserIDP } from '@prisma/client';
import { DevelopmentPlanRepository } from '../repository/development-plan.repository';
import { DevelopmentPlanResponseDto } from '../dto/development-planResponse.dto';
import {
  PaginatedServiceResponse,
  QueryParams,
} from '@common/interfaces/reusable';
import { User } from '@modules/users/entities/user.entity';

@Injectable()
export class DevelopmentPlanService {
  constructor(
    private readonly developmentPlanRepository: DevelopmentPlanRepository,
  ) {}
  async create(
    data: DevelopmentPlanDto,
    user: User,
  ): Promise<UserIDP | DevelopmentPlanResponseDto> {
    const exists = await this.findAll(
      {
        competenceId: data.competenceId,
        userId: data.userId,
        description: data.description,
        endDate: data.endDate,
        startDate: data.startDate,
        progress: data.progress,
      },
      user,
    );
    if (exists.total !== 0) return exists.data[0];
    return this.developmentPlanRepository.create(data, user);
  }

  async findAll(
    where: Prisma.UserIDPWhereInput,
    queryParams?: QueryParams,
  ): Promise<PaginatedServiceResponse<DevelopmentPlanResponseDto>> {
    const result = await this.developmentPlanRepository.findAll(
      where,
      queryParams,
    );
    return {
      data: result.data.map(this.mapDevelopmentPlanResponse),
      total: result.total,
    };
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

  async approveDevelopmentPlan(
    where: Prisma.UserIDPWhereUniqueInput,
  ): Promise<UserIDP> {
    return this.developmentPlanRepository.approveDevelopmentPlan(where);
  }

  async delete(where: Prisma.UserIDPWhereUniqueInput): Promise<void> {
    await this.developmentPlanRepository.delete(where);
  }

  mapDevelopmentPlanResponse(item) {
    let status = '';
    if (item.status === IDPStatusEnum.PENDING_APPROVAL)
      status = 'Pending Approval';
    if (item.status === IDPStatusEnum.TO_DO) status = 'To Do';
    if (item.status === IDPStatusEnum.IN_PROGRESS) status = 'In Progress';
    if (item.status === IDPStatusEnum.DONE) status = 'Done';
    return {
      ...item,
      status,
    };
  }
}
