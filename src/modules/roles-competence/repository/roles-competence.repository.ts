import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { Prisma } from '@prisma/client';
import { QueryParams } from '@common/interfaces/reusable';
import { RolesCompetenceDto } from '../dto/roles-competence.dto';

@Injectable()
export class RolesCompetenceRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: RolesCompetenceDto) {
    const result = await this.prisma.rolesCompetence.create({
      data: {
        competenceId: data.competenceId,
        roleId: data.roleId,
      },
    });
    for (const item of data.itemCompetenceId) {
      await this.prisma.rolesItemCompetence.create({
        data: {
          rolesCompetenceId: result.id,
          itemCompetenceId: item,
        },
      });
    }
    return result;
  }

  async findAll(
    where: Prisma.RolesCompetenceWhereInput,
    queryParams?: QueryParams,
  ) {
    const { orderBy, pagination } = queryParams ?? {};

    const countTotal = await this.prisma.rolesCompetence.count({
      where,
    });
    const data = await this.prisma.rolesCompetence.findMany({
      take: pagination?.limit ? +pagination.limit : undefined,
      skip: pagination?.offset ? +pagination.offset : undefined,
      orderBy,
      select: {
        id: true,
        roleId: true,
        competenceId: true,
        competence: {
          select: {
            id: true,
            name: true,
          },
        },
        roles: {
          select: {
            id: true,
            name: true,
          },
        },
        rolesItemsCompetence: {
          select: {
            id: true,
            itemCompetence: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
      where,
    });

    return {
      data: data || [],
      total: countTotal,
    };
  }

  async findOne(where: Prisma.RolesCompetenceWhereUniqueInput) {
    return this.prisma.rolesCompetence.findUnique({
      select: {
        id: true,
        roleId: true,
        competenceId: true,
        competence: {
          select: {
            id: true,
            name: true,
          },
        },
        roles: {
          select: {
            id: true,
            name: true,
          },
        },
        rolesItemsCompetence: {
          select: {
            id: true,
            itemCompetence: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
      where,
    });
  }

  async update(
    where: Prisma.RolesCompetenceWhereUniqueInput,
    data: RolesCompetenceDto,
  ) {
    return this.prisma.rolesCompetence.update({
      where,
      data,
    });
  }

  async delete(where: Prisma.RolesCompetenceWhereUniqueInput): Promise<void> {
    await this.prisma.rolesCompetence.delete({
      where,
    });
  }
}
