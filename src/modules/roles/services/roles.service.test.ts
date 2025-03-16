import { Test, TestingModule } from '@nestjs/testing';
import { RolesRepository } from '../repository/roles.repository';
import { RolesService } from './roles.service';
import { RoleDto } from '../dto/role.dto';
import { Prisma } from '@prisma/client';
import { User } from '@modules/users/entities/user.entity';
import { QueryParams } from '@common/interfaces/reusable';

describe('RolesService', () => {
  let service: RolesService;
  let repository: RolesRepository;

  const mockRepository = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    delete: jest.fn(),
    update: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RolesService,
        {
          provide: RolesRepository,
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<RolesService>(RolesService);
    repository = module.get<RolesRepository>(RolesRepository);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a Role', async () => {
    const dto: RoleDto = { departmentId: 1, name: 'Test Role' };
    const expectedResult = { id: 1, departmentId: 1, name: 'Test Role' };

    mockRepository.create.mockResolvedValue(expectedResult);
    const result = await service.create(dto);
    expect(result).toEqual(expectedResult);
    expect(repository.create).toHaveBeenCalledWith(dto);
  });

  it('should find all Roles', async () => {
    const where: Prisma.RolesWhereInput = {};
    const user: User = { id: 1, organizationId: 1 } as User;
    const queryParams: QueryParams = {};
    const expectedResult = { data: [], total: 0 };

    mockRepository.findAll.mockResolvedValue(expectedResult);
    const result = await service.findAll(where, user, queryParams);
    expect(result).toEqual(expectedResult);
    expect(repository.findAll).toHaveBeenLastCalledWith(
      where,
      user,
      queryParams,
    );
  });

  it('should find one Role by ID', async () => {
    const where: Prisma.RolesWhereUniqueInput = { id: 1 };
    const expectedResult = { id: 1, departmentId: 1, name: 'Test Role' };
    mockRepository.findOne.mockResolvedValue(expectedResult);
    const result = await service.findOne(where);
    expect(result).toEqual(expectedResult);
    expect(repository.findOne).toHaveBeenCalledWith(where);
  });

  it('should update Role by ID', async () => {
    const where: Prisma.RolesWhereUniqueInput = { id: 1 };
    const dto: RoleDto = { departmentId: 2, name: 'Role 2' };
    const expectedResult = { id: 1, departmentId: 2, name: 'Role 2' };
    mockRepository.update.mockResolvedValue(expectedResult);
    const result = await service.update(where, dto);
    expect(result).toEqual(expectedResult);
    expect(repository.update).toHaveBeenCalledWith(where, dto);
  });

  it('should delete a Role by ID', async () => {
    const where: Prisma.RolesWhereUniqueInput = { id: 1 };
    mockRepository.delete.mockResolvedValue(undefined);
    const result = await service.delete(where);
    expect(result).toBe(undefined);
    expect(repository.delete).toHaveBeenCalledWith(where);
  });
});
