import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { CreatePerfilPermissionDto } from '../dto/create-perfil-permission.dto';
import { UpdatePerfilPermissionDto } from '../dto/update-perfil-permission.dto';
import { PerfilPermissions, Prisma } from '@prisma/client';

@Injectable()
export class PerfilPermissionsRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: CreatePerfilPermissionDto): Promise<PerfilPermissions> {
    return this.prisma.perfilPermissions.create({
      data,
    });
  }

  async findAll(where: Prisma.PerfilPermissionsWhereInput) {
    return this.prisma.feature.findMany({
      include: {
        permissionFeature: {
          include: {
            permission: true,
            perfilPermissions: {
              where,
            },
          },
        },
      },
    });
  }

  async findOne(
    where: Prisma.PerfilPermissionsWhereUniqueInput,
  ): Promise<PerfilPermissions> {
    return this.prisma.perfilPermissions.findFirst({
      where,
    });
  }

  async update(
    where: Prisma.PerfilPermissionsWhereInput,
    data: UpdatePerfilPermissionDto[],
  ) {
    await this.prisma.perfilPermissions.deleteMany({
      where,
    });
    const setPermissionsId = new Set<number>();
    for (const item of data) {
      for (const permission of item.permission) {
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
    }

    if (setPermissionsId.size > 0) {
      for (const permissionId of setPermissionsId) {
        await this.prisma.perfilPermissions.create({
          data: {
            perfilId: where.perfilId as number,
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
