import { Test, TestingModule } from '@nestjs/testing';
import { RolesRepository } from './roles.repository';
import { PrismaService } from '@database/prisma.service';
import { RoleDto } from '../dto/role.dto';
import { User } from '@modules/users/entities/user.entity';

describe('RolesRepository', () => {
  let repository: RolesRepository;
  let prisma: PrismaService;

  const mockPrismaService = {
    roles: {
      create: jest.fn(),
      findMany: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      count: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RolesRepository,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    repository = module.get<RolesRepository>(RolesRepository);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(repository).toBeDefined();
  });

  describe('create', () => {
    it('should create a role', async () => {
      const dto: RoleDto = { name: 'Admin', departmentId: 1 };
      const expectedResult = { id: 1, name: 'Admin' };

      mockPrismaService.roles.create.mockResolvedValue(expectedResult);

      const result = await repository.create(dto);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('findAll', () => {
    it('should return all roles', async () => {
      mockPrismaService.roles.findMany.mockResolvedValue([]);
      mockPrismaService.roles.count.mockResolvedValue(0);

      const result = await repository.findAll({}, {} as User, {});
      expect(result).toEqual({ data: [], total: 0 });
    });
  });

  describe('findOne', () => {
    it('should return a single role', async () => {
      const expectedResult = { id: 1, name: 'Admin' };
      mockPrismaService.roles.findUnique.mockResolvedValue(expectedResult);

      const result = await repository.findOne({ id: 1 });
      expect(result).toEqual(expectedResult);
    });
  });

  describe('update', () => {
    it('should update a role', async () => {
      const dto: RoleDto = { name: 'Admin', departmentId: 1 };
      const expectedResult = { id: 1, name: 'Updated Role' };

      mockPrismaService.roles.update.mockResolvedValue(expectedResult);

      const result = await repository.update({ id: 1 }, dto);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('delete', () => {
    it('should delete a role', async () => {
      mockPrismaService.roles.delete.mockResolvedValue(undefined);

      await repository.delete({ id: 1 });
      expect(prisma.roles.delete).toHaveBeenCalledWith({ where: { id: 1 } });
    });
  });
});
