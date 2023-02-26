import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreatePerfilPermissionDto } from './dto/create-perfil-permission.dto';
import { UpdatePerfilPermissionDto } from './dto/update-perfil-permission.dto';

@Injectable()
export class PerfilPermissionsService {
  constructor(private readonly prisma: PrismaService) {}
  async create(createPerfilPermissionDto: CreatePerfilPermissionDto) {
    const perfilPermission = await this.prisma.perfilPermissions.create({
      data: createPerfilPermissionDto,
    });
    return perfilPermission;
  }

  async findAll() {
    const permissions = await this.prisma.perfilPermissions.findMany();
    return permissions;
  }

  async findOne(id: number) {
    const permission = await this.prisma.perfilPermissions.findFirst({
      where: {
        id,
      },
    });
    return permission;
  }

  async update(
    id: number,
    updatePerfilPermissionDto: UpdatePerfilPermissionDto,
  ) {
    const permission = await this.prisma.perfilPermissions.update({
      where: {
        id,
      },
      data: updatePerfilPermissionDto,
    });
    return permission;
  }

  async remove(id: number) {
    const permission = await this.prisma.perfilPermissions.delete({
      where: {
        id,
      },
    });
    return permission;
  }
}
