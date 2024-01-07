import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { PermissionFeatureDto } from '../dto/permission-feature.dto';
import { PermissionFeature, Prisma } from '@prisma/client';
import {
  PaginatedServiceResponse,
  QueryParams,
} from '@common/interfaces/reusable';

@Injectable()
export class PermissionFeaturesRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: PermissionFeatureDto): Promise<PermissionFeature> {
    return this.prisma.permissionFeature.create({
      data,
    });
  }

  async findAll(
    where: Prisma.PermissionFeatureWhereInput,
    queryParams: QueryParams,
  ): Promise<PaginatedServiceResponse<PermissionFeature>> {
    const { orderBy, pagination } = queryParams ?? {};

    const countTotal = await this.prisma.permissionFeature.count({
      where,
    });
    const data = await this.prisma.permissionFeature.findMany({
      take: pagination?.limit ? +pagination.limit : undefined,
      skip: pagination?.offset ? +pagination.offset : undefined,
      orderBy,
      where,
    });

    return {
      data: data || [],
      total: countTotal,
    };
  }

  async findOne(
    where: Prisma.PermissionFeatureWhereUniqueInput,
  ): Promise<PermissionFeature> {
    return this.prisma.permissionFeature.findUnique({
      where,
    });
  }

  async update(
    where: Prisma.PermissionFeatureWhereUniqueInput,
    data: PermissionFeatureDto,
  ): Promise<PermissionFeature> {
    return this.prisma.permissionFeature.update({
      where,
      data,
    });
  }

  async delete(where: Prisma.PermissionFeatureWhereUniqueInput): Promise<void> {
    await this.prisma.permissionFeature.delete({
      where,
    });
  }
}
