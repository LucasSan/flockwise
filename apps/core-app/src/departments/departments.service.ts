import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { User } from '../users/entities/user.entity';
import { CreateDepartmentDto } from './dto/create-department.dto';
import { UpdateDepartmentDto } from './dto/update-department.dto';
import { Department } from '@prisma/client';

@Injectable()
export class DepartmentsService {
  constructor(private readonly prisma: PrismaService) {}
  async create(
    createDepartmentDto: CreateDepartmentDto,
    user: User,
  ): Promise<Department> {
    const role = await this.prisma.department.create({
      data: {
        ...createDepartmentDto,
        ...(user.perfilId !== 3 && { organizationId: user.organizationId }),
      },
    });
    return role;
  }

  async findAll(user: User): Promise<Array<Department>> {
    const departments = await this.prisma.department.findMany({
      where: {
        ...(user.perfilId !== 3 && { organizationId: user.organizationId }),
      },
    });
    return departments;
  }

  async findOne(id: number, user: User): Promise<Department> {
    const department = await this.prisma.department.findFirst({
      where: {
        id,
        ...(user.perfilId !== 3 && { organizationId: user.organizationId }),
      },
    });
    return department;
  }

  async update(
    id: number,
    updateDepartmentDto: UpdateDepartmentDto,
    user: User,
  ): Promise<Department> {
    const department = await this.prisma.department.update({
      where: {
        id,
        ...(user.perfilId !== 3 && { organizationId: user.organizationId }),
      },
      data: updateDepartmentDto,
    });
    return department;
  }

  async remove(id: number, user: User): Promise<Department> {
    const department = await this.prisma.department.delete({
      where: {
        id,
        ...(user.perfilId !== 3 && { organizationId: user.organizationId }),
      },
    });
    return department;
  }
}
