import { Test, TestingModule } from '@nestjs/testing';
import { ScoreRangesRepository } from './score-ranges.repository';
import { PrismaService } from '@database/prisma.service';
import { User } from '@modules/users/entities/user.entity';

describe('ScoreRangesRepository', () => {
  let repository: ScoreRangesRepository;
  let prisma: PrismaService;

  const mockPrismaService = {
    scoreRange: {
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
        ScoreRangesRepository,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    repository = module.get<ScoreRangesRepository>(ScoreRangesRepository);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(repository).toBeDefined();
  });

  describe('create', () => {
    it('should create a score range', async () => {
      const data = { name: 'Score Range 1', scoreName: 'Auto', score: 50 };
      const user: User = { id: 1, organizationId: 1 } as User;

      mockPrismaService.scoreRange.create.mockResolvedValue({ id: 1, ...data });

      const result = await repository.create(data, user);
      expect(result).toEqual({ id: 1, ...data });
    });
  });

  describe('findAll', () => {
    it('should return all score ranges', async () => {
      mockPrismaService.scoreRange.findMany.mockResolvedValue([]);
      mockPrismaService.scoreRange.count.mockResolvedValue(0);

      const result = await repository.findAll({}, { id: 1 } as User, {});
      expect(result).toEqual({ data: [], total: 0 });
    });
  });

  describe('findOne', () => {
    it('should return a single score range', async () => {
      const expectedResult = { id: 1, name: 'Score Range 1', score: 50 };
      mockPrismaService.scoreRange.findUnique.mockResolvedValue(expectedResult);

      const result = await repository.findOne({ id: 1 });
      expect(result).toEqual(expectedResult);
    });
  });

  describe('update', () => {
    it('should update a score range', async () => {
      const data = { name: 'Updated Score Range' };
      const expectedResult = { id: 1, ...data };

      mockPrismaService.scoreRange.update.mockResolvedValue(expectedResult);

      const result = await repository.update({ id: 1 }, data);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('delete', () => {
    it('should delete a score range', async () => {
      mockPrismaService.scoreRange.delete.mockResolvedValue(undefined);

      await repository.delete({ id: 1 });
      expect(prisma.scoreRange.delete).toHaveBeenCalledWith({
        where: { id: 1 },
      });
    });
  });
});
