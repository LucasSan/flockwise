import { Test, TestingModule } from '@nestjs/testing';
import { UserLeaderRepository } from './user-leader.repository';
import { PrismaService } from '@database/prisma.service';
import { UserLeaderDto } from '../dto/user-leader.dto';

describe('UserLeaderRepository', () => {
  let repository: UserLeaderRepository;
  let prisma: PrismaService;

  const mockPrismaService = {
    userLeader: {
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
        UserLeaderRepository,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    repository = module.get<UserLeaderRepository>(UserLeaderRepository);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(repository).toBeDefined();
  });

  describe('create', () => {
    it('should create a User Leader', async () => {
      const dto: UserLeaderDto = {
        userId: 1,
        leaderId: 2,
        evaluationCycleId: 1,
      };
      const expectedResult = { id: 1, ...dto };

      mockPrismaService.userLeader.create.mockResolvedValue(expectedResult);

      const result = await repository.create(dto);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('findAll', () => {
    it('should return all User Leaders', async () => {
      mockPrismaService.userLeader.findMany.mockResolvedValue([]);
      mockPrismaService.userLeader.count.mockResolvedValue(0);

      const result = await repository.findAll();
      expect(result).toEqual({ data: [], total: 0 });
    });
  });

  describe('findOne', () => {
    it('should return a single User Leader', async () => {
      const expectedResult = {
        id: 1,
        userId: 1,
        leaderId: 2,
        evaluationCycleId: 1,
      };
      mockPrismaService.userLeader.findFirst.mockResolvedValue(expectedResult);

      const result = await repository.findOne({ id: 1 });
      expect(result).toEqual(expectedResult);
    });
  });

  describe('update', () => {
    it('should update a User Leader', async () => {
      const dto: UserLeaderDto = {
        userId: 1,
        leaderId: 2,
        evaluationCycleId: 1,
      };
      const expectedResult = { id: 1, ...dto };

      mockPrismaService.userLeader.update.mockResolvedValue(expectedResult);

      const result = await repository.update({ id: 1 }, dto);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('delete', () => {
    it('should delete a User Leader', async () => {
      mockPrismaService.userLeader.delete.mockResolvedValue(undefined);

      await repository.delete({ id: 1 });
      expect(prisma.userLeader.delete).toHaveBeenCalledWith({
        where: { id: 1 },
      });
    });
  });
});
