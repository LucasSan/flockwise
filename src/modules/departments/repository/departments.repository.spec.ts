import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '@database/prisma.service';
import { Prisma } from '@prisma/client';
import {
  mockCreateRepositoryDepartments,
  mockFindAllRepositoryDepartments,
  mockFindOneRepositoryDepartments,
} from '../mocks/departments.repository.mock';
import { DepartmentsRepository } from './departments.repository';
import { DepartmentDto } from '../dto/department.dto';
import { mockCurrentUser } from '@modules/users/mocks/users.service.mock';
import { User } from '@modules/users/entities/user.entity';

describe('DepartmentsRepository', () => {
  let repository: DepartmentsRepository;
  let prisma: PrismaService;
  const currentUser: User = mockCurrentUser();

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DepartmentsRepository,
        {
          provide: PrismaService,
          useValue: {
            department: {
              create: jest.fn(),
              findMany: jest.fn(),
              findUnique: jest.fn(),
              update: jest.fn(),
              delete: jest.fn(),
              count: jest.fn(() => 1),
            },
          },
        },
      ],
    }).compile();

    repository = module.get<DepartmentsRepository>(DepartmentsRepository);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(repository).toBeDefined();
  });

  it('should create a departments', async () => {
    const departmentsDto: DepartmentDto = {
      name: 'Department 1',
      level: '1',
    };
    const department = mockCreateRepositoryDepartments();
    jest.spyOn(prisma.department, 'create').mockResolvedValue(department);

    expect(await repository.create(departmentsDto, currentUser)).toEqual(
      department,
    );
    expect(prisma.department.create).toHaveBeenCalledWith({
      data: departmentsDto,
    });
  });

  it('should find all departments', async () => {
    const departments = mockFindAllRepositoryDepartments();
    const where: Prisma.DepartmentWhereInput = { id: 1 };
    jest.spyOn(prisma.department, 'findMany').mockResolvedValue(departments);

    expect(await repository.findAll(where, currentUser)).toEqual({
      data: departments,
      total: 1,
    });
    expect(prisma.department.findMany).toHaveBeenCalledTimes(1);
  });

  it('should find one departments', async () => {
    const department = mockFindOneRepositoryDepartments();
    const where: Prisma.DepartmentWhereUniqueInput = { id: 1 };
    jest.spyOn(prisma.department, 'findUnique').mockResolvedValue(department);

    expect(await repository.findOne(where, currentUser)).toEqual(department);
    expect(prisma.department.findUnique).toHaveBeenCalledTimes(1);
  });

  it('should update a department', async () => {
    const departmentDto: DepartmentDto = {
      name: 'Department 1',
      level: '1',
    };
    const department = mockCreateRepositoryDepartments();
    const where: Prisma.DepartmentWhereUniqueInput = { id: 1 };
    jest.spyOn(prisma.department, 'update').mockResolvedValue(department);

    expect(await repository.update(where, departmentDto, currentUser)).toEqual(
      department,
    );
    expect(prisma.department.update).toHaveBeenCalledWith({
      where,
      data: departmentDto,
    });
  });

  it('should delete a department', async () => {
    const where: Prisma.DepartmentWhereUniqueInput = { id: 1 };
    jest
      .spyOn(prisma.department, 'delete')
      .mockResolvedValue(mockFindOneRepositoryDepartments());

    await repository.delete(where, currentUser);
    expect(prisma.department.delete).toHaveBeenCalledWith({ where });
  });
});
