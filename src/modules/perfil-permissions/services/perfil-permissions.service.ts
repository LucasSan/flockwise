import { Injectable } from '@nestjs/common';
import { CreatePerfilPermissionDto } from '../dto/create-perfil-permission.dto';
import { UpdatePerfilPermissionDto } from '../dto/update-perfil-permission.dto';
import { Prisma } from '@prisma/client';
import { PerfilPermissionsRepository } from '../repository/perfil-permissions.repository';
import { QueryParams } from '@common/interfaces/reusable';
import { PermissionsService } from '@modules/permissions/services/permissions.service';
import { PermissionFeaturesService } from '@modules/permission-features/services/permission-features.service';
import { UserPerfilsService } from '@modules/user-perfils/services/user-perfils.service';
import { User } from '@modules/users/entities/user.entity';

@Injectable()
export class PerfilPermissionsService {
  constructor(
    private readonly permissionsService: PermissionsService,
    private readonly permissionFeatureService: PermissionFeaturesService,
    private readonly userPerfilService: UserPerfilsService,
    private readonly perfilPermissions: PerfilPermissionsRepository,
  ) {}
  async create(data: CreatePerfilPermissionDto, user: User) {
    const newPerfil = await this.userPerfilService.create(
      { name: data.name },
      user,
    );
    for (const permission of data.permission) {
      const permissionObj = await this.permissionsService.findOne({
        name: permission,
      });
      if (!permissionObj) continue;
      const permissionFeatureObj = await this.permissionFeatureService.findOne({
        permissionId: permissionObj.id,
      });
      if (!permissionFeatureObj) continue;
      await this.perfilPermissions.create({
        permissionFeatureId: permissionFeatureObj.id,
        perfilId: newPerfil.id,
      });
    }
  }

  async findAll(
    where: Prisma.PerfilPermissionsWhereInput,
    queryParams?: QueryParams,
  ) {
    const permissions = await this.perfilPermissions.findAll(
      where,
      queryParams,
    );
    return permissions.map((permission) =>
      this.transfomerPermissions(permission),
    );
  }

  async findOne(where: Prisma.PerfilPermissionsWhereInput) {
    const result = await this.perfilPermissions.findOne(where);
    if (!result) return null;
    return this.transfomerPermissions(result);
  }

  async update(
    where: Prisma.PerfilPermissionsWhereInput,
    data: UpdatePerfilPermissionDto,
  ) {
    return this.perfilPermissions.update(where, data);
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
