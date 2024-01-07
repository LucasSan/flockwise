import { Injectable } from '@nestjs/common';
import { OrganizationDto } from '../dto/organization.dto';
import { Organization, Prisma } from '@prisma/client';
import { OrganizationRepository } from '../repository/organization.repository';
import { OrganizationResponseDto } from '../dto/organizationResponse.dto';
import { QueryParams } from '@common/interfaces/reusable';
import { PaginationResponse } from '@common/helpers/pagination';

@Injectable()
export class OrganizationService {
  constructor(
    private readonly organizationRepository: OrganizationRepository,
  ) {}
  async create(data: OrganizationDto): Promise<Organization> {
    return this.organizationRepository.create(data);
  }

  async findAll(
    where: Prisma.OrganizationWhereInput,
    queryParams?: QueryParams,
  ): Promise<PaginationResponse<OrganizationResponseDto>> {
    return this.organizationRepository.findAll(where, queryParams);
  }

  async findOne(
    where: Prisma.OrganizationWhereUniqueInput,
  ): Promise<OrganizationResponseDto | null> {
    return this.organizationRepository.findOne(where);
  }

  async update(
    where: Prisma.OrganizationWhereUniqueInput,
    data: OrganizationDto,
  ): Promise<Organization> {
    return this.organizationRepository.update(where, data);
  }

  async delete(where: Prisma.OrganizationWhereUniqueInput): Promise<void> {
    await this.organizationRepository.delete(where);
  }
}
