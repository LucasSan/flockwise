import { Injectable } from '@nestjs/common';
import { User } from '../../users/entities/user.entity';
import { DepartmentDto } from '../dto/department.dto';
import { Department, Prisma } from '@prisma/client';
import { DepartmentsRepository } from '../repository/departments.repository';
import { DepartmentResponseDto } from '../dto/departmentResponse.dto';

@Injectable()
export class DepartmentsService {
  constructor(private readonly departmentRepository: DepartmentsRepository) {}
  async create(data: DepartmentDto, user: User): Promise<Department> {
    return this.departmentRepository.create(data, user);
  }

  async findAll(
    where: Prisma.DepartmentWhereInput,
    user: User,
  ): Promise<Array<DepartmentResponseDto>> {
    return this.departmentRepository.findAll(where, user);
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
