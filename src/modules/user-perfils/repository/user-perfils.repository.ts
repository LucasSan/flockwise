import { Injectable } from '@nestjs/common';
import { UserPerfilDto } from '../dto/user-perfil.dto';
import { Prisma, UserPerfil } from '@prisma/client';
import { PrismaService } from '@database/prisma.service';
import { User } from '@modules/users/entities/user.entity';

@Injectable()
export class UserPerfilsRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: UserPerfilDto, user: User): Promise<UserPerfil> {
    return this.prisma.userPerfil.create({
      data: {
        ...data,
        organizationId: user.organizationId,
      },
    });
  }

  async findAll(user: User) {
    const arrResponse = [];
    const transformed = [];
    const userPerfils = await this.prisma.userPerfil.findMany({
      where: {
        name: { not: 'God' },
        organizationId: user.organizationId,
      },
    });
    const features = await this.prisma.feature.findMany();
    for (const userPerfil of userPerfils) {
      const totalUsers = await this.prisma.user.count({
        where: {
          perfilId: userPerfil.id,
        },
      });

      transformed.push({
        perfilId: userPerfil.id,
        totalUsers,
        perfilName: userPerfil.name,
      });
      for (const feature of features) {
        const permissionFeatures = await this.prisma.permissionFeature.findMany(
          {
            select: {
              permissionId: true,
              perfilPermissions: {
                where: { perfilId: userPerfil.id },
                select: {
                  perfilId: true,
                  permissionFeature: {
                    select: {
                      featureId: true,
                      permission: true,
                    },
                  },
                },
              },
            },
            where: { featureId: feature.id },
          },
        );

        if (permissionFeatures.length > 0) {
          const response = {
            permission: [],
            id: feature.id,
            name: feature.name,
          };
          for (const permissionFeature of permissionFeatures) {
            if (!permissionFeature.perfilPermissions.length) continue;
            const permissioName =
              permissionFeature.perfilPermissions[0].permissionFeature
                .permission.name;

            if (permissionFeature.perfilPermissions.length > 0) {
              response.permission.push(permissioName);
            }
          }

          const arrResponseFiltered = arrResponse.filter(
            (item: any) => item.name == response.name,
          );
          if (arrResponseFiltered.length === 0) {
            arrResponse.push(response);
          }
        }
      }
      transformed[transformed.length - 1].features = arrResponse;
    }

    return transformed;
  }

  async findOne(where: Prisma.UserPerfilWhereInput) {
    const arrResponse = [];
    const features = await this.prisma.feature.findMany();

    for (const feature of features) {
      const permissionFeatures = await this.prisma.permissionFeature.findMany({
        where: { featureId: feature.id },
      });

      if (permissionFeatures.length > 0) {
        const response = {
          permission: [],
          id: feature.id,
          name: feature.name,
        };
        for (const permissionFeature of permissionFeatures) {
          const permissionsObj = await this.prisma.permissions.findFirst({
            where: { id: permissionFeature.permissionId },
          });

          const perfilPermissions =
            await this.prisma.perfilPermissions.findMany({
              where: {
                ...(where?.id && { perfilId: Number(where.id) }),
                permissionFeatureId: permissionFeature.id,
              },
            });

          if (perfilPermissions.length > 0) {
            response.permission.push(permissionsObj.name);
          }
        }

        arrResponse.push(response);
      }
    }
    return { features: arrResponse };
  }

  async update(
    where: Prisma.UserPerfilWhereUniqueInput,
    data: UserPerfilDto,
  ): Promise<UserPerfil> {
    return this.prisma.userPerfil.update({
      where,
      data,
    });
  }

  async delete(where: Prisma.UserPerfilWhereUniqueInput): Promise<void> {
    await this.prisma.userPerfil.delete({
      where,
    });
  }
}
