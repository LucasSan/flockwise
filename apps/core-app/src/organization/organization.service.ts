import { Injectable } from '@nestjs/common';
import { CreateOrganizationDto } from './dto/create-organization.dto';
import { UpdateOrganizationDto } from './dto/update-organization.dto';
import { PrismaService } from '../prisma.service';
import { Organization } from '@prisma/client';

@Injectable()
export class OrganizationService {
  constructor(private readonly prisma: PrismaService) {}
  async create(
    createOrganizationDto: CreateOrganizationDto,
  ): Promise<Organization> {
    const organization = await this.prisma.organization.create({
      data: createOrganizationDto,
    });
    return organization;
  }

  async findAll(): Promise<Array<Organization>> {
    const organizations = await this.prisma.organization.findMany();
    return organizations;
  }

  async findOne(id: number): Promise<Organization> {
    const organization = await this.prisma.organization.findFirst({
      where: { id },
    });
    return organization;
  }

  async update(
    id: number,
    updateOrganizationDto: UpdateOrganizationDto,
  ): Promise<Organization> {
    const organization = await this.prisma.organization.update({
      where: { id },
      data: updateOrganizationDto,
    });
    return organization;
  }

  async remove(id: number): Promise<Organization> {
    const organization = await this.prisma.organization.delete({
      where: { id },
    });
    return organization;
  }
}
