import { Injectable } from '@nestjs/common';
import { OrganizationDto } from '../dto/organization.dto';
import { PrismaService } from '@database/prisma.service';
import { Organization, Prisma } from '@prisma/client';
import { OrganizationResponseDto } from '../dto/organizationResponse.dto';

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
  ): Promise<Array<OrganizationResponseDto>> {
    return this.prisma.organization.findMany({
      select: {
        id: true,
        name: true,
      },
      where,
    });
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
