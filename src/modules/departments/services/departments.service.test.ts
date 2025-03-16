import { Test, TestingModule } from '@nestjs/testing';
import { DepartmentsRepository } from '../repository/departments.repository';
import { DepartmentsService } from './departments.service';
import { DepartmentDto } from '../dto/department.dto';
import { User } from '@modules/users/entities/user.entity';
import { Prisma } from '@prisma/client';
import { QueryParams } from '@common/interfaces/reusable';

describe('DepartmentsService', () => {
  let service: DepartmentsService;
  let repository: DepartmentsRepository;

  const mockRepository = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DepartmentsService,
        {
          provide: DepartmentsRepository,
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<DepartmentsService>(DepartmentsService);
    repository = module.get<DepartmentsRepository>(DepartmentsRepository);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create department', async () => {
    const dto: DepartmentDto = { name: 'Test', level: '1' };
    const user: User = { id: 1, organizationId: 1 } as User;
    const expectedResult = { id: 1, name: 'Test', level: '1' };
    mockRepository.create.mockResolvedValue(expectedResult);

    const result = await service.create(dto, user);
    expect(result).toEqual(expectedResult);
    expect(repository.create).toHaveBeenCalledWith(dto, user);
  });

  it('should find all departments', async () => {
    const where: Prisma.DepartmentWhereInput = {};
    const user: User = { id: 1, organizationId: 1 } as User;
    const queryParams: QueryParams = {};
    const expectedResult = { data: [], total: 0 };

    mockRepository.findAll.mockResolvedValue(expectedResult);
    const result = await service.findAll(where, user, queryParams);
    expect(result).toEqual(expectedResult);
    expect(repository.findAll).toHaveBeenCalledWith(where, user, queryParams);
  });

  it('should find department by ID', async () => {
    const where: Prisma.DepartmentWhereUniqueInput = { id: 1 };
    const user: User = { id: 1, organizationId: 1 } as User;
    const expectedResult = { id: 1, name: 'Test Department', level: '1' };

    mockRepository.findOne.mockResolvedValue(expectedResult);
    const result = await service.findOne(where, user);
    expect(result).toEqual(expectedResult);
    expect(repository.findOne).toHaveBeenCalledWith(where, user);
  });

  it('should update department by ID', async () => {
    const where: Prisma.DepartmentWhereUniqueInput = { id: 1 };
    const user: User = { id: 1, organizationId: 1 } as User;
    const dto: DepartmentDto = { name: 'New Department', level: '2' };
    const expectedResult = { id: 1, name: 'New Department', level: '2' };

    mockRepository.update.mockResolvedValue(expectedResult);
    const result = await service.update(where, dto, user);
    expect(result).toEqual(expectedResult);
    expect(repository.update).toHaveBeenCalledWith(where, dto, user);
  });

  it('should delete department by ID', async () => {
    const where: Prisma.DepartmentWhereUniqueInput = { id: 1 };
    const user: User = { id: 1, organizationId: 1 } as User;
    mockRepository.delete.mockResolvedValue(undefined);
    await service.delete(where, user);
    expect(repository.delete).toHaveBeenCalledWith(where, user);
  });
});
