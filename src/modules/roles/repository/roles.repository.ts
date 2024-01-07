import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { User } from '../../users/entities/user.entity';
import { RoleDto } from '../dto/role.dto';
import { Competences, Prisma, Roles } from '@prisma/client';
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
    user: User,
    queryParams?: QueryParams,
  ): Promise<PaginatedServiceResponse<RoleResponseDto>> {
    const { orderBy, pagination } = queryParams ?? {};

    const countTotal = await this.prisma.roles.count({
      where: {
        id: user.roleId,
      },
    });
    const data = await this.prisma.roles.findMany({
      take: pagination?.limit ? +pagination.limit : undefined,
      skip: pagination?.offset ? +pagination.offset : undefined,
      orderBy,
      select: {
        id: true,
        name: true,
      },
      where: {
        id: user.roleId,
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
