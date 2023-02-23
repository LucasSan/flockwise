import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateUserPermissionDto } from './dto/create-user-permission.dto';
import { UpdateUserPermissionDto } from './dto/update-user-permission.dto';

@Injectable()
export class UserPermissionsService {
  constructor(private readonly prisma: PrismaService) {}
  async create(createUserPermissionDto: CreateUserPermissionDto) {
    const userPermission = await this.prisma.userPermissions.create({
      data: createUserPermissionDto,
    });
    return userPermission;
  }

  async findAll() {
    const permissions = await this.prisma.userPermissions.findMany();
    return permissions;
  }

  async findOne(id: number) {
    const permission = await this.prisma.userPermissions.findOne({
      where: {
        id,
      },
    });
    return permission;
  }

  async update(id: number, updateUserPermissionDto: UpdateUserPermissionDto) {
    const permission = await this.prisma.userPermissions.update({
      where: {
        id,
      },
      data: updateUserPermissionDto,
    });
    return permission;
  }

  async remove(id: number) {
    const permission = await this.prisma.userPermissions.delete({
      where: {
        id,
      },
    });
    return permission;
  }
}
