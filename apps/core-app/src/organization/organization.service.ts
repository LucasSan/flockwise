import { Injectable } from '@nestjs/common';
import { CreateOrganizationDto } from './dto/create-organization.dto';
import { UpdateOrganizationDto } from './dto/update-organization.dto';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class OrganizationService {
  async create(createOrganizationDto: CreateOrganizationDto) {
    const prisma = new PrismaClient();
    const organization = await prisma.organization.create({
      data: createOrganizationDto,
    });
    return organization;
  }

  async findAll() {
    const prisma = new PrismaClient();
    const organizations = await prisma.organization.findMany();
    return organizations;
  }

  async findOne(id: number) {
    const prisma = new PrismaClient();
    const organization = await prisma.organization.findFirst({ where: { id } });
    return organization;
  }

  update(id: number, updateOrganizationDto: UpdateOrganizationDto) {
    return `This action updates a #${id} organization`;
  }

  async remove(id: number) {
    const prisma = new PrismaClient();
    const organization = await prisma.organization.delete({ where: { id } });
    return organization;
  }
}
