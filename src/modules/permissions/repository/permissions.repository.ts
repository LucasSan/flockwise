import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { PermissionDto } from '../dto/permission.dto';
import { Permissions, Prisma } from '@prisma/client';
import { QueryParams } from '@common/interfaces/reusable';

@Injectable()
export class PermissionsRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: PermissionDto): Promise<Permissions> {
    return this.prisma.permissions.create({
      data,
    });
  }

  async findAll(
    where: Prisma.PermissionsWhereInput,
    queryParams?: QueryParams,
  ) {
    const { orderBy, pagination } = queryParams ?? {};

    const countTotal = await this.prisma.permissions.count({
      where,
    });
    const data = await this.prisma.permissions.findMany({
      take: pagination?.limit ? +pagination.limit : undefined,
      skip: pagination?.offset ? +pagination.offset : undefined,
      orderBy,
      select: {
        id: true,
        name: true,
        description: true,
        permissionFeature: {
          select: {
            feature: {
              select: {
                id: true,
                name: true,
                isActive: true,
              },
            },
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

  async findOne(where: Prisma.PermissionsWhereUniqueInput) {
    return this.prisma.permissions.findUnique({
      select: {
        id: true,
        name: true,
        permissionFeature: {
          select: {
            feature: {
              select: {
                id: true,
                name: true,
                isActive: true,
              },
            },
          },
        },
      },
      where,
    });
  }

  async update(
    where: Prisma.PermissionsWhereUniqueInput,
    data: PermissionDto,
  ): Promise<Permissions> {
    return this.prisma.permissions.update({
      where,
      data,
    });
  }

  async delete(where: Prisma.PermissionsWhereUniqueInput): Promise<void> {
    await this.prisma.permissions.delete({
      where,
    });
  }
}
