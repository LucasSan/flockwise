import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { PermissionDto } from '../dto/permission.dto';
import { Permissions, Prisma } from '@prisma/client';
import { QueryParams } from '@common/interfaces/reusable';
import { User } from '@modules/users/entities/user.entity';
import { isSuperUser } from '@common/enums/perfil.enum';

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
    user?: User,
  ) {
    const { orderBy } = queryParams ?? {};
    const userPerfil = user.perfilId
      ? await this.prisma.userPerfil.findFirst({
          where: { id: user.perfilId },
        })
      : null;

    const countTotal = await this.prisma.permissions.count({
      where,
    });
    const data = await this.prisma.permissions.findMany({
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
      where: {
        ...where,
        ...(!isSuperUser(userPerfil?.name) && {
          name: {
            notIn: [
              'organization:create',
              'organization:list',
              'organization:update',
              'organization:delete',
            ],
          },
        }),
      },
    });

    return {
      data: data || [],
      total: countTotal,
    };
  }

  async findOne(where: Prisma.PermissionsWhereInput) {
    return this.prisma.permissions.findFirst({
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
