import { Test, TestingModule } from '@nestjs/testing';
import { DepartmentsService } from './departments.service';
import { DepartmentsRepository } from '../repository/departments.repository';
import { DepartmentDto } from '../dto/department.dto';
import { Prisma } from '@prisma/client';
import {
  mockCreateServiceDepartments,
  mockFindAllServiceDepartments,
  mockFindOneServiceDepartments,
} from '../mocks/departments.service.mock';
import { mockCurrentUser } from '@modules/users/mocks/users.service.mock';
import { User } from '@modules/users/entities/user.entity';

describe('DepartmentsService', () => {
  let service: DepartmentsService;
  let repo: DepartmentsRepository;
  const currentUser: User = mockCurrentUser();

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DepartmentsService,
        {
          provide: DepartmentsRepository,
          useValue: {
            create: jest.fn(),
            findAll: jest.fn(),
            findOne: jest.fn(),
            update: jest.fn(),
            delete: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<DepartmentsService>(DepartmentsService);
    repo = module.get<DepartmentsRepository>(DepartmentsRepository);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a departments', async () => {
    const departmentDto: DepartmentDto = {
      name: 'Department 1',
      level: '1',
    };
    const department = mockCreateServiceDepartments();
    jest.spyOn(repo, 'create').mockResolvedValue(department);

    expect(await service.create(departmentDto, currentUser)).toEqual(
      department,
    );
    expect(repo.create).toHaveBeenCalledTimes(1);
  });

  it('should find all departments', async () => {
    const departments = mockFindAllServiceDepartments();
    jest.spyOn(repo, 'findAll').mockResolvedValue(departments);

    expect(await service.findAll({}, currentUser)).toEqual(departments);
    expect(repo.findAll).toHaveBeenCalledTimes(1);
  });

  it('should find one department', async () => {
    const department = mockFindOneServiceDepartments();
    const where: Prisma.DepartmentWhereUniqueInput = { id: 1 };
    jest.spyOn(repo, 'findOne').mockResolvedValue(department);

    expect(await service.findOne(where, currentUser)).toEqual(department);
    expect(repo.findOne).toHaveBeenCalledTimes(1);
  });

  it('should update a department', async () => {
    const departmentDto: DepartmentDto = {
      name: 'Department 1',
      level: '1.0.0.0',
    };
    const department = mockCreateServiceDepartments();
    const where: Prisma.DepartmentWhereUniqueInput = { id: 1 };
    jest.spyOn(repo, 'update').mockResolvedValue(department);

    expect(await service.update(where, departmentDto, currentUser)).toEqual(
      department,
    );
    expect(repo.update).toHaveBeenCalledTimes(1);
  });

  it('should delete a department', async () => {
    const where: Prisma.DepartmentWhereUniqueInput = {
      id: 1,
    };
    jest.spyOn(repo, 'delete').mockResolvedValue();

    await service.delete(where, currentUser);
    expect(repo.delete).toHaveBeenCalledTimes(1);
  });
});
