import { Injectable } from '@nestjs/common';
import { PermissionDto } from '../dto/permission.dto';
import { Permissions, Prisma } from '@prisma/client';
import { PermissionsRepository } from '../repository/permissions.repository';
import { PermissionResponseDto } from '../dto/permissionResponse.dto';
import {
  PaginatedServiceResponse,
  QueryParams,
} from '@common/interfaces/reusable';
import { User } from '@modules/users/entities/user.entity';

@Injectable()
export class PermissionsService {
  constructor(private readonly permissionsRepository: PermissionsRepository) {}
  async create(data: PermissionDto): Promise<Permissions> {
    return this.permissionsRepository.create(data);
  }

  async findAll(
    where: Prisma.PermissionsWhereInput,
    queryParams?: QueryParams,
    user?: User,
  ): Promise<PaginatedServiceResponse<PermissionResponseDto>> {
    const permissions = await this.permissionsRepository.findAll(
      where,
      queryParams,
      user,
    );
    const data = permissions.data.map(this.transformPermissions);
    return {
      data,
      total: permissions.total,
    };
  }

  private transformPermissions(permission): PermissionResponseDto {
    const response: PermissionResponseDto = {
      id: permission.id,
      name: permission.name,
      description: permission.description,
      features: [],
    };
    for (const feature of permission.permissionFeature) {
      response.features.push({
        id: feature.feature.id,
        name: feature.feature.name,
        isActive: feature.feature.isActive,
      });
    }
    return response;
  }

  async findOne(
    where: Prisma.PermissionsWhereInput,
  ): Promise<PermissionResponseDto | null> {
    const result = await this.permissionsRepository.findOne(where);
    if (!result) return null;
    return this.transformPermissions(result);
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
