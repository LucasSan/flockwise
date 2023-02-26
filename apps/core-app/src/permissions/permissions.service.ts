import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreatePermissionDto } from './dto/create-permission.dto';
import { UpdatePermissionDto } from './dto/update-permission.dto';

@Injectable()
export class PermissionsService {
  constructor(private readonly prisma: PrismaService) {}
  async create(createPermissionDto: CreatePermissionDto) {
    const permission = await this.prisma.permissions.create({
      data: createPermissionDto,
    });
    return permission;
  }

  async findAll() {
    const permissions = await this.prisma.permissions.findMany();
    return permissions;
  }

  async findOne(id: number) {
    const permission = await this.prisma.permissions.findFirst({
      where: {
        id,
      },
    });
    return permission;
  }

  async update(id: number, updatePermissionDto: UpdatePermissionDto) {
    const permission = await this.prisma.permissions.update({
      where: {
        id,
      },
      data: updatePermissionDto,
    });
    return permission;
  }

  async remove(id: number) {
    const permission = await this.prisma.permissions.delete({
      where: {
        id,
      },
    });
    return permission;
  }
}
