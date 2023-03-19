import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateUserPerfilDto } from './dto/create-user-perfil.dto';
import { UpdateUserPerfilDto } from './dto/update-user-perfil.dto';

@Injectable()
export class UserPerfilsService {
  constructor(private readonly prisma: PrismaService) {}
  async create(createUserPerfilDto: CreateUserPerfilDto) {
    const userPerfil = await this.prisma.userPerfil.create({
      data: createUserPerfilDto,
    });
    return userPerfil;
  }

  async findAll() {
    const userPerfils = await this.prisma.userPerfil.findMany({
      where: {
        name: { not: 'God' },
      },
    });
    return userPerfils;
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
    return arrResponse;
  }

  async update(id: number, updateUserPerfilDto: UpdateUserPerfilDto) {
    const userPerfil = await this.prisma.userPerfil.update({
      where: { id },
      data: updateUserPerfilDto,
    });
    return userPerfil;
  }

  async remove(id: number) {
    const userPerfil = await this.prisma.userPerfil.delete({
      where: { id },
    });
    return userPerfil;
  }
}
