import { Test, TestingModule } from '@nestjs/testing';
import { DevelopmentPlanRepository } from './development-plan.repository';
import { PrismaService } from '@database/prisma.service';
import { DevelopmentPlanDto } from '../dto/development-plan.dto';
import { User } from '@modules/users/entities/user.entity';
import { Prisma } from '@prisma/client';
import { QueryParams } from '@common/interfaces/reusable';

describe('DevelopmentPlanRepository', () => {
  let repository: DevelopmentPlanRepository;
  let prisma: PrismaService;

  const mockPrismaService = {
    userIDP: {
      create: jest.fn(),
      findMany: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      count: jest.fn(),
    },
    userLeader: {
      findMany: jest.fn(),
    },
    organizationConfig: {
      findFirst: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DevelopmentPlanRepository,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    repository = module.get<DevelopmentPlanRepository>(
      DevelopmentPlanRepository,
    );
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(repository).toBeDefined();
  });

  describe('create', () => {
    it('should create a development plan', async () => {
      const dto: DevelopmentPlanDto = {
        userId: 1,
        description: 'Plan',
        startDate: new Date(),
        endDate: new Date(),
        progress: 0,
      };
      const user: User = { id: 1, organizationId: 1 } as User;

      mockPrismaService.organizationConfig.findFirst.mockResolvedValue({
        idpLeaderApproval: false,
      });
      mockPrismaService.userIDP.create.mockResolvedValue({ id: 1, ...dto });

      const result = await repository.create(dto, user);
      expect(result).toEqual({ id: 1, ...dto });
    });
  });

  describe('findAll', () => {
    it('should return all development plans', async () => {
      const where: Prisma.UserIDPWhereInput = { userId: 1 };
      const queryParams: QueryParams = {};
      mockPrismaService.userIDP.findMany.mockResolvedValue([]);
      mockPrismaService.userIDP.count.mockResolvedValue(0);
      const result = await repository.findAll(where, queryParams);
      expect(result).toEqual({ data: [], total: 0 });
    });
  });

  describe('findOne', () => {
    it('should return a single development plan', async () => {
      mockPrismaService.userIDP.findUnique.mockResolvedValue({
        id: 1,
        description: 'Plan',
      });

      const result = await repository.findOne({ id: 1 });
      expect(result).toEqual({ id: 1, description: 'Plan' });
    });
  });

  describe('update', () => {
    it('should update a development plan', async () => {
      const dto: DevelopmentPlanDto = {
        progress: 50,
        description: 'Plan',
        startDate: new Date(),
        endDate: new Date(),
        userId: 1,
        competenceId: 1,
      };
      mockPrismaService.userIDP.update.mockResolvedValue({ id: 1, ...dto });

      const result = await repository.update({ id: 1 }, dto);
      expect(result).toEqual({ id: 1, ...dto });
    });
  });

  describe('delete', () => {
    it('should delete a development plan', async () => {
      mockPrismaService.userIDP.delete.mockResolvedValue(undefined);

      await repository.delete({ id: 1 });
      expect(prisma.userIDP.delete).toHaveBeenCalledWith({ where: { id: 1 } });
    });
  });
});
