import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreatePerfilPermissionDto } from './dto/create-perfil-permission.dto';
import { UpdatePerfilPermissionDto } from './dto/update-perfil-permission.dto';
import { PerfilPermissions } from '@prisma/client';

@Injectable()
export class PerfilPermissionsService {
  constructor(private readonly prisma: PrismaService) {}
  async create(
    createPerfilPermissionDto: CreatePerfilPermissionDto,
  ): Promise<PerfilPermissions> {
    const perfilPermission = await this.prisma.perfilPermissions.create({
      data: createPerfilPermissionDto,
    });
    return perfilPermission;
  }

  async findAll(id: number) {
    const permissions = await this.prisma.feature.findMany({
      include: {
        permissionFeature: {
          include: {
            permission: true,
            perfilPermissions: {
              where: {
                perfilId: id,
              },
            },
          },
        },
      },
    });
    const response = this.transfomerPermissions(permissions);
    return response;
  }

  transfomerPermissions(permissions) {
    const response = [];
    for (const permission of permissions) {
      const model = {
        id: permission.id,
        name: permission.name,
        permission: [],
      };
      for (const permissionFeature of permission.permissionFeature) {
        model.permission.push(permissionFeature.permission.name);
      }
      response.push(model);
    }
    return response;
  }

  async findOne(id: number): Promise<PerfilPermissions> {
    const permission = await this.prisma.perfilPermissions.findFirst({
      where: {
        id,
      },
    });
    return permission;
  }

  async update(
    id: number,
    updatePerfilPermissionDto: UpdatePerfilPermissionDto[],
  ) {
    await this.prisma.perfilPermissions.deleteMany({
      where: {
        perfilId: id,
      },
    });
    const setPermissionsId = new Set<number>();
    for (const item of updatePerfilPermissionDto) {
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
            perfilId: id,
            permissionFeatureId: +permissionId,
          },
        });
      }
    }

    const response = await this.findAll(id);
    return response;
  }

  async remove(id: number): Promise<PerfilPermissions> {
    const permission = await this.prisma.perfilPermissions.delete({
      where: {
        id,
      },
    });
    return permission;
  }
}
