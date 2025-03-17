import { Test, TestingModule } from '@nestjs/testing';
import { UserPairRepository } from './user-pair.repository';
import { PrismaService } from '@database/prisma.service';
import { UserPairDto } from '../dto/user-pair.dto';

describe('UserPairRepository', () => {
  let repository: UserPairRepository;
  let prisma: PrismaService;

  const mockPrismaService = {
    userPairs: {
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
        UserPairRepository,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    repository = module.get<UserPairRepository>(UserPairRepository);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(repository).toBeDefined();
  });

  describe('create', () => {
    it('should create a User Pair', async () => {
      const dto: UserPairDto = { userId: 1, pairId: 2, evaluationCycleId: 1 };
      const expectedResult = { id: 1, ...dto };

      mockPrismaService.userPairs.create.mockResolvedValue(expectedResult);

      const result = await repository.create(dto);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('findAll', () => {
    it('should return all User Pairs', async () => {
      mockPrismaService.userPairs.findMany.mockResolvedValue([]);
      mockPrismaService.userPairs.count.mockResolvedValue(0);

      const result = await repository.findAll();
      expect(result).toEqual({ data: [], total: 0 });
    });
  });

  describe('findOne', () => {
    it('should return a single User Pair', async () => {
      const expectedResult = {
        id: 1,
        userId: 1,
        pairId: 2,
        evaluationCycleId: 1,
      };
      mockPrismaService.userPairs.findFirst.mockResolvedValue(expectedResult);

      const result = await repository.findOne({ id: 1 });
      expect(result).toEqual(expectedResult);
    });
  });

  describe('update', () => {
    it('should update a User Pair', async () => {
      const dto: UserPairDto = { userId: 1, pairId: 2, evaluationCycleId: 1 };
      const expectedResult = { id: 1, ...dto };

      mockPrismaService.userPairs.update.mockResolvedValue(expectedResult);

      const result = await repository.update({ id: 1 }, dto);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('delete', () => {
    it('should delete a User Pair', async () => {
      mockPrismaService.userPairs.delete.mockResolvedValue(undefined);

      await repository.delete({ id: 1 });
      expect(prisma.userPairs.delete).toHaveBeenCalledWith({
        where: { id: 1 },
      });
    });
  });
});
