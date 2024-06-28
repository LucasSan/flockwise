import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { User } from '../../users/entities/user.entity';
import { RoleDto } from '../dto/role.dto';
import { Prisma, Roles } from '@prisma/client';
import { RoleResponseDto } from '../dto/roleResponse.dto';
import {
  PaginatedServiceResponse,
  QueryParams,
} from '@common/interfaces/reusable';

@Injectable()
export class RolesRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: RoleDto): Promise<Roles> {
    return this.prisma.roles.create({
      data,
    });
  }

  async findAll(
    where: Prisma.RolesWhereInput,
    user?: User,
    queryParams?: QueryParams,
  ): Promise<PaginatedServiceResponse<RoleResponseDto>> {
    const { orderBy, pagination } = queryParams ?? {};
    const whereData = !!where ? { id: user.roleId } : where;

    const countTotal = await this.prisma.roles.count({
      where: {
        ...whereData,
        department: {
          organizationId: user.organizationId,
        },
      },
    });
    const data = await this.prisma.roles.findMany({
      take: pagination?.limit ? +pagination.limit : undefined,
      skip: pagination?.offset ? +pagination.offset : undefined,
      orderBy,
      select: {
        id: true,
        name: true,
        departmentId: true,
      },
      where: {
        ...whereData,
        department: {
          organizationId: user.organizationId,
        },
      },
    });

    return {
      data: data || [],
      total: countTotal,
    };
  }

  async findOne(
    where: Prisma.RolesWhereUniqueInput,
  ): Promise<RoleResponseDto | null> {
    return this.prisma.roles.findUnique({
      select: {
        id: true,
        name: true,
        departmentId: true,
      },
      where,
    });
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

  async findCompetencesByRole(where: Prisma.RolesWhereInput) {
    return this.prisma.rolesCompetence.findMany({
      where: {
        roleId: where.id as number,
      },
      select: {
        competence: {
          select: {
            id: true,
            name: true,
            createdAt: true,
            updatedAt: true,
          },
        },
        roles: {
          select: {
            id: true,
            name: true,
            departmentId: true,
            createdAt: true,
            updatedAt: true,
          },
        },
      },
    });
  }
}
