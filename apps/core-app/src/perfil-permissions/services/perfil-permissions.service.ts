import { Injectable } from '@nestjs/common';
import { CreatePerfilPermissionDto } from '../dto/create-perfil-permission.dto';
import { UpdatePerfilPermissionDto } from '../dto/update-perfil-permission.dto';
import { PerfilPermissions, Prisma } from '@prisma/client';
import { PerfilPermissionsRepository } from '../repository/perfil-permissions.repository';

@Injectable()
export class PerfilPermissionsService {
  constructor(
    private readonly perfilPermissions: PerfilPermissionsRepository,
  ) {}
  async create(data: CreatePerfilPermissionDto): Promise<PerfilPermissions> {
    return this.perfilPermissions.create(data);
  }

  async findAll(where: Prisma.PerfilPermissionsWhereInput) {
    const permissions = await this.perfilPermissions.findAll(where);
    return this.transfomerPermissions(permissions);
  }

  private transfomerPermissions(permissions) {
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

  async findOne(
    where: Prisma.PerfilPermissionsWhereUniqueInput,
  ): Promise<PerfilPermissions> {
    return this.perfilPermissions.findOne(where);
  }

  async update(
    where: Prisma.PerfilPermissionsWhereInput,
    data: UpdatePerfilPermissionDto[],
  ) {
    await this.perfilPermissions.update(where, data);
    return this.findAll(where);
  }

  async delete(where: Prisma.PerfilPermissionsWhereUniqueInput): Promise<void> {
    await this.perfilPermissions.delete(where);
  }
}
