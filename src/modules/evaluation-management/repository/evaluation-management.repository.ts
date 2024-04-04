import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { User } from '../../users/entities/user.entity';
import { QueryParams } from '@common/interfaces/reusable';

@Injectable()
export class EvaluationManagementRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(user: User, queryParams?: QueryParams) {
    const { orderBy, pagination } = queryParams ?? {};

    const countTotal = await this.prisma.evaluationType.count({
      where: {
        ...(user.perfilId !== 3 && { organizationId: user.organizationId }),
      },
    });
    const data = await this.prisma.user.findMany({
      take: pagination?.limit ? +pagination.limit : undefined,
      skip: pagination?.offset ? +pagination.offset : undefined,
      orderBy,
      select: {
        id: true,
        name: true,
        userLeaders: {
          select: {
            id: true,
            leader: {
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
          },
        },
        userPairs: {
          select: {
            id: true,
            pair: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
        roles: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      where: {
        ...(user.perfilId !== 3 && { organizationId: user.organizationId }),
      },
    });

    return {
      data: data || [],
      total: countTotal,
    };
  }
}
