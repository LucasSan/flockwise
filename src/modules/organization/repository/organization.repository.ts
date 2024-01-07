import { Injectable } from '@nestjs/common';
import { OrganizationDto } from '../dto/organization.dto';
import { PrismaService } from '@database/prisma.service';
import { Organization, Prisma } from '@prisma/client';
import { OrganizationResponseDto } from '../dto/organizationResponse.dto';
import { QueryParams } from '@common/interfaces/reusable';
import { PaginationResponse } from '@common/helpers/pagination';

@Injectable()
export class OrganizationRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: OrganizationDto): Promise<Organization> {
    return this.prisma.organization.create({
      data,
    });
  }

  async findAll(
    where: Prisma.OrganizationWhereInput,
    queryParams?: QueryParams,
  ): Promise<PaginationResponse<OrganizationResponseDto>> {
    const { orderBy, pagination } = queryParams ?? {};

    const countTotal = await this.prisma.organization.count({
      where,
    });
    const data = await this.prisma.organization.findMany({
      take: pagination?.limit ? +pagination.limit : undefined,
      skip: pagination?.offset ? +pagination.offset : undefined,
      orderBy,
      select: {
        id: true,
        name: true,
      },
      where,
    });

    return {
      data: data || [],
      total: countTotal,
    };
  }

  async findOne(
    where: Prisma.OrganizationWhereUniqueInput,
  ): Promise<OrganizationResponseDto | null> {
    return this.prisma.organization.findUnique({
      select: {
        id: true,
        name: true,
      },
      where,
    });
  }

  async update(
    where: Prisma.OrganizationWhereUniqueInput,
    data: OrganizationDto,
  ): Promise<Organization> {
    return this.prisma.organization.update({
      where,
      data,
    });
  }

  async delete(where: Prisma.OrganizationWhereUniqueInput): Promise<void> {
    await this.prisma.organization.delete({
      where,
    });
  }
}
