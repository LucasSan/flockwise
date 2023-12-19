import { Injectable } from '@nestjs/common';
import { CreateUserPerfilDto } from '../dto/create-user-perfil.dto';
import { UpdateUserPerfilDto } from '../dto/update-user-perfil.dto';
import { UserPerfil } from '@prisma/client';
import { PrismaService } from '@database/prisma.service';

@Injectable()
export class UserPerfilsService {
  constructor(private readonly prisma: PrismaService) {}
  async create(createUserPerfilDto: CreateUserPerfilDto): Promise<UserPerfil> {
    const userPerfil = await this.prisma.userPerfil.create({
      data: createUserPerfilDto,
    });
    return userPerfil;
  }

  async findAll() {
    const arrResponse = [];
    const transformed = [];
    const userPerfils = await this.prisma.userPerfil.findMany({
      where: {
        name: { not: 'God' },
      },
    });
    const features = await this.prisma.feature.findMany();
    for (const userPerfil of userPerfils) {
      transformed.push({
        perfilId: userPerfil.id,
        perfilName: userPerfil.name,
      });
      for (const feature of features) {
        const permissionFeatures = await this.prisma.permissionFeature.findMany(
          {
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
            const permissionsObj = await this.prisma.permissions.findFirst({
              where: { id: permissionFeature.permissionId },
            });

            const perfilPermissions =
              await this.prisma.perfilPermissions.findMany({
                where: {
                  permissionFeatureId: permissionFeature.id,
                },
              });

            if (perfilPermissions.length > 0) {
              response.permission.push(permissionsObj.name);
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

  async findOne(id: number) {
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
                perfilId: id,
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
    id: number,
    updateUserPerfilDto: UpdateUserPerfilDto,
  ): Promise<UserPerfil> {
    const userPerfil = await this.prisma.userPerfil.update({
      where: { id },
      data: updateUserPerfilDto,
    });
    return userPerfil;
  }

  async remove(id: number): Promise<UserPerfil> {
    const userPerfil = await this.prisma.userPerfil.delete({
      where: { id },
    });
    return userPerfil;
  }
}
