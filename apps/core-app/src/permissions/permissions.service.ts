import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreatePermissionDto } from './dto/create-permission.dto';
import { UpdatePermissionDto } from './dto/update-permission.dto';
import { Permissions } from '@prisma/client';

@Injectable()
export class PermissionsService {
  constructor(private readonly prisma: PrismaService) {}
  async create(createPermissionDto: CreatePermissionDto): Promise<Permissions> {
    const permission = await this.prisma.permissions.create({
      data: createPermissionDto,
    });
    return permission;
  }

  async findAll() {
    const permissions = await this.prisma.feature.findMany({
      include: {
        permissionFeature: {
          include: {
            permission: true,
          },
        },
      },
    });
    const response = this.transformPermissions(permissions);
    return response;
  }

  transformPermissions(permissions) {
    const response = [];
    for (const permission of permissions) {
      for (const feature of permission.permissionFeature) {
        response.push({
          id: permission.id,
          name: permission.name,
          isActive: permission.isActive,
          permission: feature.permission.name,
          permissionId: feature.permission.id,
        });
      }
    }
    return response;
  }

  async findOne(id: number): Promise<Permissions> {
    const permission = await this.prisma.permissions.findFirst({
      where: {
        id,
      },
    });
    return permission;
  }

  async update(
    id: number,
    updatePermissionDto: UpdatePermissionDto,
  ): Promise<Permissions> {
    const permission = await this.prisma.permissions.update({
      where: {
        id,
      },
      data: updatePermissionDto,
    });
    return permission;
  }

  async remove(id: number): Promise<Permissions> {
    const permission = await this.prisma.permissions.delete({
      where: {
        id,
      },
    });
    return permission;
  }
}
