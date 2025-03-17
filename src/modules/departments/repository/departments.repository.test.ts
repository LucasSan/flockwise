import { Test, TestingModule } from '@nestjs/testing';
import { DepartmentsRepository } from './departments.repository';
import { PrismaService } from '@database/prisma.service';
import { DepartmentDto } from '../dto/department.dto';
import { User } from '@modules/users/entities/user.entity';
import { Prisma } from '@prisma/client';

describe('DepartmentsRepository', () => {
  let repository: DepartmentsRepository;
  let prisma: PrismaService;

  const mockPrismaService = {
    department: {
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
        DepartmentsRepository,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    repository = module.get<DepartmentsRepository>(DepartmentsRepository);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(repository).toBeDefined();
  });

  describe('create', () => {
    it('should create a department', async () => {
      const dto: DepartmentDto = { name: 'HR', level: '1' };
      const user: User = { id: 1, organizationId: 1 } as User;
      const expectedResult = { id: 1, name: 'HR', level: '1' };

      mockPrismaService.department.create.mockResolvedValue(expectedResult);

      const result = await repository.create(dto, user);
      expect(result).toEqual(expectedResult);
      expect(prisma.department.create).toHaveBeenCalledWith({
        data: { ...dto, organizationId: user.organizationId },
      });
    });
  });

  describe('findAll', () => {
    it('should return all departments', async () => {
      const expectedResult = { data: [], total: 0 };
      mockPrismaService.department.findMany.mockResolvedValue([]);
      mockPrismaService.department.count.mockResolvedValue(0);

      const result = await repository.findAll({}, { id: 1 } as User);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('findOne', () => {
    it('should return a single department', async () => {
      const expectedResult = { id: 1, name: 'HR', level: '1' };
      mockPrismaService.department.findUnique.mockResolvedValue(expectedResult);

      const result = await repository.findOne({ id: 1 }, { id: 1 } as User);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('update', () => {
    it('should update a department', async () => {
      const expectedResult = { id: 1, name: 'Updated HR', level: '2' };
      mockPrismaService.department.update.mockResolvedValue(expectedResult);

      const result = await repository.update(
        { id: 1 },
        { name: 'Updated HR', level: '2' },
        { id: 1 } as User,
      );
      expect(result).toEqual(expectedResult);
    });
  });

  describe('delete', () => {
    it('should delete a department', async () => {
      const where: Prisma.DepartmentWhereUniqueInput = { id: 1 };
      const user: User = { id: 1, organizationId: 1 } as User;
      mockPrismaService.department.delete.mockResolvedValue(undefined);
      await repository.delete(where, user);
      expect(prisma.department.delete).toHaveBeenCalledWith({
        where: { ...where, organizationId: user.organizationId },
      });
    });
  });
});
