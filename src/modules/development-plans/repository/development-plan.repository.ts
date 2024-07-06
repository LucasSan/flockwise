import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { DevelopmentPlanDto } from '../dto/development-plan.dto';
import { IDPStatusEnum, Prisma, UserIDP } from '@prisma/client';
import { DevelopmentPlanResponseDto } from '../dto/development-planResponse.dto';
import {
  PaginatedServiceResponse,
  QueryParams,
} from '@common/interfaces/reusable';
import { User } from '@modules/users/entities/user.entity';

@Injectable()
export class DevelopmentPlanRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: DevelopmentPlanDto, user: User): Promise<UserIDP> {
    let status: IDPStatusEnum = IDPStatusEnum.TO_DO;
    const organizationConfig = await this.prisma.organizationConfig.findFirst({
      where: {
        organizationId: user.organizationId,
      },
    });

    if (data.userId === user.id && organizationConfig.idpLeaderApproval)
      status = IDPStatusEnum.PENDING_APPROVAL;
    return this.prisma.userIDP.create({
      data: {
        ...data,
        createdByUserId: user.id,
        status,
      },
    });
  }

  async findAll(
    where: Prisma.UserIDPWhereInput,
    queryParams?: QueryParams,
  ): Promise<PaginatedServiceResponse<DevelopmentPlanResponseDto>> {
    const { orderBy, pagination } = queryParams ?? {};

    const userLeader = await this.prisma.userLeader.findMany({
      where: {
        leaderId: where.userId as number,
      },
    });

    const whereUser = {
      ...where,
      userId: { in: [where.userId] },
    };

    const userId = Object.keys(where).find((key) => key === 'userId');
    if (userId) whereUser.userId.in.push(Number(where.userId));
    if (userLeader && userLeader.length) {
      for (const itemUserLeader of userLeader) {
        if (itemUserLeader.evaluationCycleId !== null) {
          whereUser.userId.in.push(itemUserLeader.userId);
        }
      }
    }

    const countTotal = await this.prisma.userIDP.count({
      where: whereUser as Prisma.UserIDPWhereInput,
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
        status: true,
        user: {
          select: {
            id: true,
            name: true,
            roles: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
        createdByUser: {
          select: {
            id: true,
            name: true,
            roles: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
        competence: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      where: whereUser as Prisma.UserIDPWhereInput,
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
        status: true,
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
    let status: IDPStatusEnum = IDPStatusEnum.IN_PROGRESS;
    if (data.progress === 100) {
      status = IDPStatusEnum.DONE;
    } else if (data.progress === 0) {
      status = IDPStatusEnum.TO_DO;
    }

    return this.prisma.userIDP.update({
      where,
      data: {
        ...data,
        status,
      },
    });
  }

  async approveDevelopmentPlan(where: Prisma.UserIDPWhereUniqueInput) {
    return this.prisma.userIDP.update({
      where,
      data: {
        status: IDPStatusEnum.TO_DO,
      },
    });
  }

  async delete(where: Prisma.UserIDPWhereUniqueInput): Promise<void> {
    await this.prisma.userIDP.delete({
      where,
    });
  }
}
