import { Injectable } from '@nestjs/common';
import { User } from '../../users/entities/user.entity';
import { DepartmentDto } from '../dto/department.dto';
import { Department, Prisma } from '@prisma/client';
import { DepartmentsRepository } from '../repository/departments.repository';
import { DepartmentResponseDto } from '../dto/departmentResponse.dto';
import { QueryParams } from '@common/interfaces/reusable';
import { PaginationResponse } from '@common/helpers/pagination';

@Injectable()
export class DepartmentsService {
  constructor(private readonly departmentRepository: DepartmentsRepository) {}
  async create(
    data: DepartmentDto,
    user: User,
  ): Promise<Department | DepartmentResponseDto> {
    const exists = await this.findAll({ name: data.name }, user);
    if (exists.total !== 0) return exists.data[0];
    return this.departmentRepository.create(data, user);
  }

  async findAll(
    where: Prisma.DepartmentWhereInput,
    user: User,
    queryParams?: QueryParams,
  ): Promise<PaginationResponse<DepartmentResponseDto>> {
    return this.departmentRepository.findAll(where, user, queryParams);
  }

  async findOne(
    where: Prisma.DepartmentWhereUniqueInput,
    user: User,
  ): Promise<DepartmentResponseDto | null> {
    return this.departmentRepository.findOne(where, user);
  }

  async update(
    where: Prisma.DepartmentWhereUniqueInput,
    data: DepartmentDto,
    user: User,
  ): Promise<Department> {
    return this.departmentRepository.update(where, data, user);
  }

  async delete(
    where: Prisma.DepartmentWhereUniqueInput,
    user: User,
  ): Promise<void> {
    await this.departmentRepository.delete(where, user);
  }
}
