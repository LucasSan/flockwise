import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { User } from '../../users/entities/user.entity';
import { RoleDto } from '../dto/role.dto';
import { Competences, Prisma, Roles } from '@prisma/client';

@Injectable()
export class RolesRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: RoleDto): Promise<Roles> {
    return this.prisma.roles.create({
      data,
    });
  }

  async findAll(user: User): Promise<Array<Roles>> {
    return this.prisma.roles.findMany({
      where: {
        id: user.roleId,
      },
    });
  }

  async findOne(where: Prisma.RolesWhereUniqueInput): Promise<Roles> {
    return this.prisma.roles.findUnique({ where });
  }

  async update(
    where: Prisma.RolesWhereUniqueInput,
    data: RoleDto,
  ): Promise<Roles> {
    return this.prisma.roles.update({
      where,
      data,
    });
  }

  async delete(where: Prisma.RolesWhereUniqueInput): Promise<void> {
    await this.prisma.roles.delete({ where });
  }

  async findCompetencesByRole(
    where: Prisma.RolesWhereInput,
  ): Promise<Array<Roles & { competences: Array<Competences> }>> {
    return this.prisma.roles.findMany({
      where: {
        competences: {
          some: {
            roleId: where.id as number,
          },
        },
      },
      include: {
        competences: {
          where: {
            roleId: where.id as number,
          },
        },
      },
    });
  }
}
