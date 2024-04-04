import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { DevelopmentPlanDto } from '../dto/development-plan.dto';
import { Prisma, UserIDP } from '@prisma/client';
import { DevelopmentPlanResponseDto } from '../dto/development-planResponse.dto';
import {
  PaginatedServiceResponse,
  QueryParams,
} from '@common/interfaces/reusable';

@Injectable()
export class DevelopmentPlanRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: DevelopmentPlanDto): Promise<UserIDP> {
    const statusId = await this.prisma.iDPStatus.findFirst({
      where: { name: 'To Do' },
    });
    return this.prisma.userIDP.create({
      data: {
        ...data,
        statusId: statusId?.id,
      },
    });
  }

  async findAll(
    where: Prisma.UserIDPWhereInput,
    queryParams?: QueryParams,
  ): Promise<PaginatedServiceResponse<DevelopmentPlanResponseDto>> {
    const { orderBy, pagination } = queryParams ?? {};

    const countTotal = await this.prisma.userIDP.count({
      where,
    });
    const data = await this.prisma.userIDP.findMany({
      take: pagination?.limit ? +pagination.limit : undefined,
      skip: pagination?.offset ? +pagination.offset : undefined,
      orderBy,
      select: {
        id: true,
        description: true,
        progress: true,
        startDate: true,
        endDate: true,
        user: {
          select: {
            id: true,
            name: true,
          },
        },
        competence: {
          select: {
            id: true,
            name: true,
          },
        },
        status: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      where,
    });

    return {
      data: data || [],
      total: countTotal,
    };
  }

  async findOne(
    where: Prisma.UserIDPWhereUniqueInput,
  ): Promise<DevelopmentPlanResponseDto | null> {
    return this.prisma.userIDP.findUnique({
      select: {
        id: true,
        description: true,
        progress: true,
        startDate: true,
        endDate: true,
      },
      where,
    });
  }

  async update(
    where: Prisma.UserIDPWhereUniqueInput,
    data: DevelopmentPlanDto,
  ): Promise<UserIDP> {
    return this.prisma.userIDP.update({
      where,
      data,
    });
  }

  async delete(where: Prisma.UserIDPWhereUniqueInput): Promise<void> {
    await this.prisma.userIDP.delete({
      where,
    });
  }
}
