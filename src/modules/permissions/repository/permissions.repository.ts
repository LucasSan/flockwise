import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { PermissionDto } from '../dto/permission.dto';
import { Permissions, Prisma } from '@prisma/client';

@Injectable()
export class PermissionsRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: PermissionDto): Promise<Permissions> {
    return this.prisma.permissions.create({
      data,
    });
  }

  async findAll(where: Prisma.FeatureWhereInput) {
    return this.prisma.feature.findMany({
      where,
      include: {
        permissionFeature: {
          include: {
            permission: true,
          },
        },
      },
    });
  }

  async findOne(
    where: Prisma.PermissionsWhereUniqueInput,
  ): Promise<Permissions> {
    return this.prisma.permissions.findUnique({
      where,
    });
  }

  async update(
    where: Prisma.PermissionsWhereUniqueInput,
    data: PermissionDto,
  ): Promise<Permissions> {
    return this.prisma.permissions.update({
      where,
      data,
    });
  }

  async delete(where: Prisma.PermissionsWhereUniqueInput): Promise<void> {
    await this.prisma.permissions.delete({
      where,
    });
  }
}
