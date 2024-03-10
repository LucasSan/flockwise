import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { UpdatePerfilPermissionDto } from '../dto/update-perfil-permission.dto';
import { PerfilPermissions, Prisma } from '@prisma/client';
import { QueryParams } from '@common/interfaces/reusable';

@Injectable()
export class PerfilPermissionsRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(data) {
    return this.prisma.perfilPermissions.create({
      data,
    });
  }

  async findAll(
    where: Prisma.PerfilPermissionsWhereInput,
    queryParams?: QueryParams,
  ) {
    const { orderBy } = queryParams ?? {};

    return this.prisma.feature.findMany({
      orderBy,
      select: {
        permissionFeature: {
          select: {
            permission: true,
            perfilPermissions: { where },
          },
        },
      },
    });
  }

  async findOne(
    where: Prisma.PerfilPermissionsWhereInput,
  ): Promise<PerfilPermissions> {
    return this.prisma.perfilPermissions.findFirst({
      where,
    });
  }

  async update(
    where: Prisma.PerfilPermissionsWhereInput,
    data: UpdatePerfilPermissionDto,
  ) {
    await this.prisma.perfilPermissions.deleteMany({
      where,
    });
    const setPermissionsId = new Set<number>();
    if (data.name) {
      await this.prisma.userPerfil.update({
        where: {
          id: Number(where.perfilId),
        },
        data: {
          name: data.name,
        },
      });
    }

    for (const permission of data.permission) {
      const permissionObj = await this.prisma.permissions.findFirst({
        include: {
          permissionFeature: true,
        },
        where: {
          name: permission,
        },
      });
      if (permissionObj && permissionObj.permissionFeature.length > 0) {
        setPermissionsId.add(permissionObj.permissionFeature[0].id);
      }
    }

    if (setPermissionsId.size > 0) {
      for (const permissionId of setPermissionsId) {
        await this.prisma.perfilPermissions.create({
          data: {
            perfilId: Number(where.perfilId),
            permissionFeatureId: permissionId,
          },
        });
      }
    }
  }

  async delete(where: Prisma.PerfilPermissionsWhereUniqueInput): Promise<void> {
    await this.prisma.perfilPermissions.delete({
      where,
    });
  }
}
