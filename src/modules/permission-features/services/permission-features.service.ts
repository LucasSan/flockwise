import { Injectable } from '@nestjs/common';
import { PermissionFeatureDto } from '../dto/permission-feature.dto';
import { PermissionFeature, Prisma } from '@prisma/client';
import { PermissionFeaturesRepository } from '../repository/permission-features.repository';
import {
  PaginatedServiceResponse,
  QueryParams,
} from '@common/interfaces/reusable';

@Injectable()
export class PermissionFeaturesService {
  constructor(
    private readonly permissionFeaturesRepository: PermissionFeaturesRepository,
  ) {}
  async create(data: PermissionFeatureDto): Promise<PermissionFeature> {
    return this.permissionFeaturesRepository.create(data);
  }

  async findAll(
    where: Prisma.PermissionFeatureWhereInput,
    queryParams: QueryParams,
  ): Promise<PaginatedServiceResponse<PermissionFeature>> {
    return this.permissionFeaturesRepository.findAll(where, queryParams);
  }

  async findOne(
    where: Prisma.PermissionFeatureWhereUniqueInput,
  ): Promise<PermissionFeature> {
    return this.permissionFeaturesRepository.findOne(where);
  }

  async update(
    where: Prisma.PermissionFeatureWhereUniqueInput,
    data: PermissionFeatureDto,
  ): Promise<PermissionFeature> {
    return this.permissionFeaturesRepository.update(where, data);
  }

  async delete(where: Prisma.PermissionFeatureWhereUniqueInput): Promise<void> {
    await this.permissionFeaturesRepository.delete(where);
  }
}
