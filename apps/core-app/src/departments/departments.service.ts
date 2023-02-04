import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateDepartmentDto } from './dto/create-department.dto';
import { UpdateDepartmentDto } from './dto/update-department.dto';

@Injectable()
export class DepartmentsService {
  constructor(private readonly prisma: PrismaService) {}
  async create(createDepartmentDto: CreateDepartmentDto) {
    const role = await this.prisma.department.create({
      data: createDepartmentDto,
    });
    return role;
  }

  async findAll() {
    const departments = await this.prisma.department.findMany();
    return departments;
  }

  async findOne(id: number) {
    const department = await this.prisma.department.findFirst({
      where: { id },
    });
    return department;
  }

  async update(id: number, updateDepartmentDto: UpdateDepartmentDto) {
    return `This action updates a #${id} department`;
  }

  async remove(id: number) {
    const department = await this.prisma.department.delete({ where: { id } });
    return department;
  }
}
