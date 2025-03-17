import { Test, TestingModule } from '@nestjs/testing';
import { EvaluationTypesRepository } from './evaluation-type.repository';
import { PrismaService } from '@database/prisma.service';
import { EvaluationTypeDto } from '../dto/evaluation-type.dto';
import { User } from '@modules/users/entities/user.entity';
import { EvaluationTypeEnum, Prisma } from '@prisma/client';

describe('EvaluationTypesRepository', () => {
  let repository: EvaluationTypesRepository;
  let prisma: PrismaService;

  const mockPrismaService = {
    evaluationType: {
      create: jest.fn(),
      findMany: jest.fn(),
      findFirst: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      count: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EvaluationTypesRepository,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    repository = module.get<EvaluationTypesRepository>(
      EvaluationTypesRepository,
    );
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(repository).toBeDefined();
  });

  describe('create', () => {
    it('should create an evaluation type', async () => {
      const dto: EvaluationTypeDto = {
        name: EvaluationTypeEnum.AUTO,
        weight: 100,
      };
      const user: User = { id: 1, organizationId: 1 } as User;

      mockPrismaService.evaluationType.create.mockResolvedValue({
        id: 1,
        ...dto,
      });

      const result = await repository.create(dto, user);
      expect(result).toEqual({ id: 1, ...dto });
    });
  });

  describe('findAll', () => {
    it('should return all evaluation types', async () => {
      mockPrismaService.evaluationType.findMany.mockResolvedValue([]);
      mockPrismaService.evaluationType.count.mockResolvedValue(0);

      const result = await repository.findAll({ id: 1 } as User, {});
      expect(result).toEqual({ data: [], total: 0 });
    });
  });

  describe('findOne', () => {
    it('should return a single evaluation type', async () => {
      mockPrismaService.evaluationType.findFirst.mockResolvedValue({
        id: 1,
        name: 'Type 1',
        weight: 100,
      });

      const result = await repository.findOne({ id: 1 }, { id: 1 } as User);
      expect(result).toEqual({ id: 1, name: 'Type 1', weight: 100 });
    });
  });

  describe('update', () => {
    it('should update an evaluation type', async () => {
      const where: Prisma.EvaluationTypeWhereUniqueInput = { id: 1 };
      const dto = { name: EvaluationTypeEnum.LEADER, weight: 150 };
      const user: User = { id: 1, organizationId: 1 } as User;

      mockPrismaService.evaluationType.update.mockResolvedValue({
        id: 1,
        ...dto,
      });

      const result = await repository.update(where, dto, user);
      expect(result).toEqual({ id: 1, ...dto });
    });
  });

  describe('delete', () => {
    it('should delete an evaluation type', async () => {
      const where: Prisma.EvaluationTypeWhereUniqueInput = { id: 1 };
      const user: User = { id: 1, organizationId: 1 } as User;
      mockPrismaService.evaluationType.delete.mockResolvedValue(undefined);

      await repository.delete(where, user);
      expect(prisma.evaluationType.delete).toHaveBeenCalledWith({
        where: { id: 1, organizationId: 1 },
      });
    });
  });
});
