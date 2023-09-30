import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreatePermissionFeatureDto } from './dto/create-permission-feature.dto';
import { UpdatePermissionFeatureDto } from './dto/update-permission-feature.dto';
import { PermissionFeature } from '@prisma/client';

@Injectable()
export class PermissionFeaturesService {
  constructor(private readonly prisma: PrismaService) {}
  async create(
    createPermissionFeatureDto: CreatePermissionFeatureDto,
  ): Promise<PermissionFeature> {
    const permissionFeature = await this.prisma.permissionFeature.create({
      data: createPermissionFeatureDto,
    });
    return permissionFeature;
  }

  async findAll(): Promise<Array<PermissionFeature>> {
    const permissionFeatures = await this.prisma.permissionFeature.findMany();
    return permissionFeatures;
  }

  async findOne(id: number): Promise<PermissionFeature> {
    const permissionFeature = await this.prisma.permissionFeature.findUnique({
      where: { id },
    });
    return permissionFeature;
  }

  async update(
    id: number,
    updatePermissionFeatureDto: UpdatePermissionFeatureDto,
  ): Promise<PermissionFeature> {
    const permissionFeature = await this.prisma.permissionFeature.update({
      where: { id },
      data: updatePermissionFeatureDto,
    });
    return permissionFeature;
  }

  async remove(id: number): Promise<PermissionFeature> {
    const permissionFeature = await this.prisma.permissionFeature.delete({
      where: { id },
    });
    return permissionFeature;
  }
}
