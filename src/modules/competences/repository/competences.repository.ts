import { Injectable } from '@nestjs/common';
import { CompetenceDto } from '../dto/competence.dto';
import { PrismaService } from '@database/prisma.service';
import { Competences, Prisma } from '@prisma/client';
import { CompetenceResponseDto } from '../dto/competenceReponse.dto';
import { QueryParams } from '@common/interfaces/reusable';
import { PaginationResponse } from '@common/helpers/pagination';
import { User } from '@modules/users/entities/user.entity';

@Injectable()
export class CompetencesRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: CompetenceDto): Promise<Competences> {
    return this.prisma.competences.create({
      data,
    });
  }

  async findAll(
    where: Prisma.CompetencesWhereInput,
    user: User,
    queryParams?: QueryParams,
  ): Promise<PaginationResponse<CompetenceResponseDto>> {
    const { orderBy, pagination } = queryParams ?? {};

    const countTotal = await this.prisma.competences.count({
      where: {
        ...where,
        rolesCompetence: {
          some: {
            roles: {
              department: {
                organizationId: user.organizationId,
              },
            },
          },
        },
      },
    });
    const data = await this.prisma.competences.findMany({
      take: pagination?.limit ? +pagination.limit : undefined,
      skip: pagination?.offset ? +pagination.offset : undefined,
      orderBy,
      select: {
        id: true,
        name: true,
        competenceTypes: {
          select: {
            id: true,
            name: true,
          },
        },
        rolesCompetence: {
          select: {
            id: true,
            roleId: true,
            roles: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
        itemCompetences: {
          select: {
            id: true,
            name: true,
            autoWeight: true,
            leaderWeight: true,
            pairsWeight: true,
          },
        },
      },
      where: {
        ...where,
        rolesCompetence: {
          some: {
            roles: {
              department: {
                organizationId: user.organizationId,
              },
            },
          },
        },
      },
    });

    const formattedData = [];
    for (const item of data) {
      const model = item.rolesCompetence.map((role) => role.roles);
      delete item.rolesCompetence;
      formattedData.push({
        ...item,
        model,
      });
    }

    return {
      data: formattedData || [],
      total: countTotal,
    };
  }

  async findOne(
    where: Prisma.CompetencesWhereUniqueInput,
  ): Promise<CompetenceResponseDto | null> {
    const data = await this.prisma.competences.findUnique({
      where,
      select: {
        id: true,
        name: true,
        competenceTypes: {
          select: {
            id: true,
            name: true,
          },
        },
        rolesCompetence: {
          select: {
            id: true,
            roleId: true,
            roles: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
        itemCompetences: {
          select: {
            id: true,
            name: true,
            autoWeight: true,
            leaderWeight: true,
            pairsWeight: true,
          },
        },
      },
    });

    const formattedData = data
      ? {
          ...data,
          roles: data.rolesCompetence.map((role) => role.roles),
        }
      : null;
    formattedData && delete formattedData.rolesCompetence;
    return formattedData;
  }

  async update(
    where: Prisma.CompetencesWhereUniqueInput,
    data: CompetenceDto,
  ): Promise<Competences> {
    return this.prisma.competences.update({
      where,
      data,
    });
  }

  async delete(where: Prisma.CompetencesWhereUniqueInput): Promise<void> {
    await this.prisma.competences.delete({ where });
  }
}
