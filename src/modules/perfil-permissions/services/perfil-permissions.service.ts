import { Injectable } from '@nestjs/common';
import { CreatePerfilPermissionDto } from '../dto/create-perfil-permission.dto';
import { UpdatePerfilPermissionDto } from '../dto/update-perfil-permission.dto';
import { Prisma } from '@prisma/client';
import { PerfilPermissionsRepository } from '../repository/perfil-permissions.repository';
import { QueryParams } from '@common/interfaces/reusable';

@Injectable()
export class PerfilPermissionsService {
  constructor(
    private readonly perfilPermissions: PerfilPermissionsRepository,
  ) {}
  async create(data: CreatePerfilPermissionDto) {
    const result = await this.perfilPermissions.create(data);
    return this.findOne({ id: result.id });
  }

  async findAll(
    where: Prisma.PerfilPermissionsWhereInput,
    queryParams?: QueryParams,
  ) {
    const { pagination } = queryParams;
    const permissions = await this.perfilPermissions.findAll(
      where,
      queryParams,
    );
    pagination.setTotal(permissions.length);
    return permissions.map((permission) =>
      this.transfomerPermissions(permission),
    );
  }

  async findOne(where: Prisma.PerfilPermissionsWhereUniqueInput) {
    const result = await this.perfilPermissions.findOne(where);
    return this.transfomerPermissions(result);
  }

  async update(
    where: Prisma.PerfilPermissionsWhereInput,
    data: UpdatePerfilPermissionDto[],
  ) {
    await this.perfilPermissions.update(where, data);
    return this.findOne({ id: +where.id });
  }

  async delete(where: Prisma.PerfilPermissionsWhereUniqueInput): Promise<void> {
    await this.perfilPermissions.delete(where);
  }

  private transfomerPermissions(permission) {
    const model = {
      id: permission.id,
      name: permission.name,
      permission: [],
    };
    for (const permissionFeature of permission.permissionFeature) {
      model.permission.push(permissionFeature.permission.name);
    }
    return model;
  }
}
