import { Test, TestingModule } from '@nestjs/testing';
import { EvaluationCyclesRepository } from './evaluation-cycle.repository';
import { PrismaService } from '@database/prisma.service';
import { EvaluationCycleDto } from '../dto/evaluation-cycle.dto';
import { User } from '@modules/users/entities/user.entity';

describe('EvaluationCyclesRepository', () => {
  let repository: EvaluationCyclesRepository;
  let prisma: PrismaService;

  const mockPrismaService = {
    evaluationCycle: {
      create: jest.fn(),
      findMany: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      count: jest.fn(),
    },
    scoreRange: {
      findMany: jest.fn(),
    },
    scoreRangeEvaluationCycle: {
      create: jest.fn(),
      deleteMany: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EvaluationCyclesRepository,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    repository = module.get<EvaluationCyclesRepository>(
      EvaluationCyclesRepository,
    );
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(repository).toBeDefined();
  });

  describe('create', () => {
    it('should create an evaluation cycle', async () => {
      const dto: EvaluationCycleDto = {
        name: 'Cycle 1',
        cycleEndAt: new Date(),
        cycleStartAt: new Date(),
        description: 'Cycle 1',
        scoreRangeName: 'Range 1',
      };
      const user: User = { id: 1, organizationId: 1 } as User;
      const expectedResult = { id: 1, name: 'Cycle 1' };

      mockPrismaService.evaluationCycle.create.mockResolvedValue(
        expectedResult,
      );
      mockPrismaService.scoreRange.findMany.mockResolvedValue([{ id: 1 }]);
      mockPrismaService.scoreRangeEvaluationCycle.create.mockResolvedValue(
        undefined,
      );

      const result = await repository.create(dto, user);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('findAll', () => {
    it('should return all evaluation cycles', async () => {
      mockPrismaService.evaluationCycle.findMany.mockResolvedValue([]);
      mockPrismaService.evaluationCycle.count.mockResolvedValue(0);
      const user: User = { id: 1, organizationId: 1 } as User;
      const result = await repository.findAll({}, user, {});
      expect(result).toEqual({ data: [], total: 0 });
    });
  });

  describe('update', () => {
    it('should update an evaluation cycle', async () => {
      const dto: EvaluationCycleDto = {
        name: 'Updated Cycle 1',
        cycleEndAt: new Date(),
        cycleStartAt: new Date(),
        description: 'Cycle 1',
        scoreRangeName: 'Range 1',
      };
      mockPrismaService.evaluationCycle.update.mockResolvedValue({
        id: 1,
        ...dto,
      });

      const result = await repository.update({ id: 1 }, dto);
      expect(result).toEqual({ id: 1, ...dto });
    });
  });

  describe('delete', () => {
    it('should delete an evaluation cycle', async () => {
      mockPrismaService.evaluationCycle.delete.mockResolvedValue(undefined);

      await repository.delete({ id: 1 });
      expect(prisma.evaluationCycle.update).toHaveBeenCalledWith({
        where: { id: 1 },
        data: {
          isActive: false,
        },
      });
    });
  });
});
