import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { Prisma } from '@prisma/client';
import { QueryParams } from '@common/interfaces/reusable';
import { PaginationResponse } from '@common/helpers/pagination';
import { CompetenceTypesDto } from '../dto/competence-types.dto';
import { CompetenceTypesResponseDto } from '../dto/competence-typesResponse.dto';
import { User } from '@modules/users/entities/user.entity';

@Injectable()
export class CompetenceTypesRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(
    data: CompetenceTypesDto,
    user: User,
  ): Promise<CompetenceTypesResponseDto> {
    return this.prisma.competenceType.create({
      data: {
        ...data,
        organizationId: user.organizationId,
      },
    });
  }

  async findAll(
    where: Prisma.CompetenceTypeWhereInput,
    user: User,
    queryParams?: QueryParams,
  ): Promise<PaginationResponse<CompetenceTypesResponseDto>> {
    const { orderBy, pagination } = queryParams ?? {};

    const countTotal = await this.prisma.competenceType.count({
      where: {
        ...where,
        organizationId: user.organizationId,
      },
    });
    const data = await this.prisma.competenceType.findMany({
      take: pagination?.limit ? +pagination.limit : undefined,
      skip: pagination?.offset ? +pagination.offset : undefined,
      orderBy,
      select: {
        id: true,
        name: true,
      },
      where: {
        ...where,
        organizationId: user.organizationId,
      },
    });

    return {
      data: data || [],
      total: countTotal,
    };
  }

  async findOne(
    where: Prisma.CompetenceTypeWhereUniqueInput,
  ): Promise<CompetenceTypesResponseDto | null> {
    return this.prisma.competenceType.findUnique({
      where,
      select: {
        id: true,
        name: true,
      },
    });
  }

  async update(
    where: Prisma.CompetenceTypeWhereUniqueInput,
    data: CompetenceTypesDto,
  ): Promise<CompetenceTypesResponseDto> {
    return this.prisma.competenceType.update({
      where,
      data,
    });
  }

  async delete(where: Prisma.CompetenceTypeWhereUniqueInput): Promise<void> {
    await this.prisma.competenceType.delete({ where });
  }
}
