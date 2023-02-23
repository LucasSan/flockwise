import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { User } from '../users/entities/user.entity';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';

@Injectable()
export class RolesService {
  constructor(private readonly prisma: PrismaService) {}
  async create(createRoleDto: CreateRoleDto) {
    const role = await this.prisma.roles.create({
      data: createRoleDto,
    });
    return role;
  }

  async findAll(user: User) {
    const roles = await this.prisma.roles.findMany({
      where: {
        id: user.roleId,
      },
    });
    return roles;
  }

  async findOne(id: number) {
    const role = await this.prisma.roles.findFirst({ where: { id } });
    return role;
  }

  async update(id: number, updateRoleDto: UpdateRoleDto) {
    const role = await this.prisma.roles.update({
      where: { id },
      data: updateRoleDto,
    });
    return role;
  }

  async remove(id: number) {
    const role = await this.prisma.roles.delete({ where: { id } });
    return role;
  }

  async findCompetencesByRole(id: number) {
    const competences = await this.prisma.roles.findMany({
      where: {
        competences: {
          some: {
            roleId: id,
          },
        },
      },
      include: {
        competences: {
          where: {
            roleId: id,
          },
        },
      },
    });
    return competences;
  }
}
