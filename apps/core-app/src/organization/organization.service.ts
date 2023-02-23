import { Injectable } from '@nestjs/common';
import { CreateOrganizationDto } from './dto/create-organization.dto';
import { UpdateOrganizationDto } from './dto/update-organization.dto';
import { PrismaService } from '../prisma.service';

@Injectable()
export class OrganizationService {
  constructor(private readonly prisma: PrismaService) {}
  async create(createOrganizationDto: CreateOrganizationDto) {
    const organization = await this.prisma.organization.create({
      data: createOrganizationDto,
    });
    return organization;
  }

  async findAll() {
    const organizations = await this.prisma.organization.findMany();
    return organizations;
  }

  async findOne(id: number) {
    const organization = await this.prisma.organization.findFirst({
      where: { id },
    });
    return organization;
  }

  async update(id: number, updateOrganizationDto: UpdateOrganizationDto) {
    const organization = await this.prisma.organization.update({
      where: { id },
      data: updateOrganizationDto,
    });
    return organization;
  }

  async remove(id: number) {
    const organization = await this.prisma.organization.delete({
      where: { id },
    });
    return organization;
  }
}
