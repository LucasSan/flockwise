import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { PermissionFeatureDto } from '../dto/permission-feature.dto';
import { PermissionFeature, Prisma } from '@prisma/client';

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
  ): Promise<Array<PermissionFeature>> {
    return this.prisma.permissionFeature.findMany({
      where,
    });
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
