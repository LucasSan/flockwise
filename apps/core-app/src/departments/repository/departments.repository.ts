import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';
import { User } from '../../users/entities/user.entity';
import { DepartmentDto } from '../dto/department.dto';
import { Department, Prisma } from '@prisma/client';

@Injectable()
export class DepartmentsRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(
    data: DepartmentDto,
    user: User,
  ): Promise<Department> {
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
  ): Promise<Array<Department>> {
    const departments = await this.prisma.department.findMany({
      where: {
        ...where,
        ...(user.perfilId !== 3 && { organizationId: user.organizationId }),
      },
    });
    return departments;
  }

  async findOne(
    where: Prisma.DepartmentWhereUniqueInput,
    user: User,
  ): Promise<Department> {
    return this.prisma.department.findFirst({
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
    const department = await this.prisma.department.update({
      where: {
        ...where,
        ...(user.perfilId !== 3 && { organizationId: user.organizationId }),
      },
      data,
    });
    return department;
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
