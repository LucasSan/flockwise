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
    const idpStatus = await this.prisma.iDPStatus.findMany();
    let statusId = 0;
    if (data.progress < 100 && data.progress > 0) {
      statusId = idpStatus.find((status) => status.name === 'In Progress')?.id;
    } else if (data.progress === 100) {
      statusId = idpStatus.find((status) => status.name === 'Done')?.id;
    } else {
      statusId = idpStatus.find((status) => status.name === 'To Do')?.id;
    }

    return this.prisma.userIDP.update({
      where,
      data: {
        ...data,
        statusId,
      },
    });
  }

  async delete(where: Prisma.UserIDPWhereUniqueInput): Promise<void> {
    await this.prisma.userIDP.delete({
      where,
    });
  }
}
