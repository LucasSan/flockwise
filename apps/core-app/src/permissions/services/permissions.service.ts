import { Injectable } from '@nestjs/common';
import { PermissionDto } from '../dto/permission.dto';
import { Permissions, Prisma } from '@prisma/client';
import { PermissionsRepository } from '../repository/permissions.repository';

@Injectable()
export class PermissionsService {
  constructor(private readonly permissionsRepository: PermissionsRepository) {}
  async create(data: PermissionDto): Promise<Permissions> {
    return this.permissionsRepository.create(data);
  }

  async findAll(where: Prisma.FeatureWhereInput) {
    const permissions = await this.permissionsRepository.findAll(where);
    return this.transformPermissions(permissions);
  }

  private transformPermissions(permissions) {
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

  async findOne(
    where: Prisma.PermissionsWhereUniqueInput,
  ): Promise<Permissions> {
    return this.permissionsRepository.findOne(where);
  }

  async update(
    where: Prisma.PermissionsWhereUniqueInput,
    data: PermissionDto,
  ): Promise<Permissions> {
    return this.permissionsRepository.update(where, data);
  }

  async delete(where: Prisma.PermissionsWhereUniqueInput): Promise<void> {
    await this.permissionsRepository.delete(where);
  }
}
