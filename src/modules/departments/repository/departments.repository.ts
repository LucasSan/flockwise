import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { User } from '../../users/entities/user.entity';
import { DepartmentDto } from '../dto/department.dto';
import { Department, Prisma } from '@prisma/client';
import { DepartmentResponseDto } from '../dto/departmentResponse.dto';
import {
  PaginatedServiceResponse,
  QueryParams,
} from '@common/interfaces/reusable';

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
    queryParams?: QueryParams,
  ): Promise<PaginatedServiceResponse<DepartmentResponseDto>> {
    const { orderBy, pagination } = queryParams ?? {};

    const countTotal = await this.prisma.department.count({
      where,
    });
    const data = await this.prisma.department.findMany({
      take: pagination?.limit ? +pagination.limit : undefined,
      skip: pagination?.offset ? +pagination.offset : undefined,
      select: {
        id: true,
        name: true,
        level: true,
      },
      orderBy,
      where: {
        ...where,
        ...(user.perfilId !== 3 && { organizationId: user.organizationId }),
      },
    });

    return {
      data: data || [],
      total: countTotal,
    };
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
