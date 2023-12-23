import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { User } from '../../users/entities/user.entity';
import { DepartmentDto } from '../dto/department.dto';
import { Department, Prisma } from '@prisma/client';
import { DepartmentResponseDto } from '../dto/departmentResponse.dto';

@Injectable()
export class DepartmentsRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: DepartmentDto, user: User): Promise<Department> {
    return this.prisma.department.create({
      data: {
        ...data,
        ...(user.perfilId !== 3 && { organizationId: user.organizationId }),
      },
    });
  }

  async findAll(
    where: Prisma.DepartmentWhereInput,
    user: User,
  ): Promise<Array<DepartmentResponseDto>> {
    return this.prisma.department.findMany({
      select: {
        id: true,
        name: true,
        level: true,
      },
      where: {
        ...where,
        ...(user.perfilId !== 3 && { organizationId: user.organizationId }),
      },
    });
  }

  async findOne(
    where: Prisma.DepartmentWhereUniqueInput,
    user: User,
  ): Promise<DepartmentResponseDto | null> {
    return this.prisma.department.findUnique({
      select: {
        id: true,
        name: true,
        level: true,
      },
      where: {
        ...where,
        ...(user.perfilId !== 3 && { organizationId: user.organizationId }),
      },
    });
  }

  async update(
    where: Prisma.DepartmentWhereUniqueInput,
    data: DepartmentDto,
    user: User,
  ): Promise<Department> {
    return this.prisma.department.update({
      where: {
        ...where,
        ...(user.perfilId !== 3 && { organizationId: user.organizationId }),
      },
      data,
    });
  }

  async delete(
    where: Prisma.DepartmentWhereUniqueInput,
    user: User,
  ): Promise<void> {
    await this.prisma.department.delete({
      where: {
        ...where,
        ...(user.perfilId !== 3 && { organizationId: user.organizationId }),
      },
    });
  }
}
