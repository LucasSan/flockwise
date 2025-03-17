import { Test, TestingModule } from '@nestjs/testing';
import { ItemCompetencesRepository } from './item-competences.repository';
import { PrismaService } from '@database/prisma.service';
import { ItemCompetenceDto } from '../dto/item-competence.dto';
import { User } from '@modules/users/entities/user.entity';

describe('ItemCompetencesRepository', () => {
  let repository: ItemCompetencesRepository;
  let prisma: PrismaService;

  const mockPrismaService = {
    itemCompetences: {
      create: jest.fn(),
      findMany: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      count: jest.fn(),
    },
    rolesCompetence: {
      create: jest.fn(),
    },
    rolesItemCompetence: {
      create: jest.fn(),
      findMany: jest.fn(),
    },
    evaluationType: {
      findFirst: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ItemCompetencesRepository,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    repository = module.get<ItemCompetencesRepository>(
      ItemCompetencesRepository,
    );
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(repository).toBeDefined();
  });

  describe('create', () => {
    it('should create an item competence', async () => {
      const dto: ItemCompetenceDto = {
        name: 'Test Competence',
        competenceId: 1,
        autoWeight: 50,
        leaderWeight: 50,
        pairsWeight: 0,
        finalWeight: 100,
        rolesId: [1, 2],
      };
      const expectedResult = { id: 1, ...dto };

      mockPrismaService.rolesCompetence.create.mockResolvedValue({ id: 1 });

      mockPrismaService.itemCompetences.create.mockResolvedValue(
        expectedResult,
      );

      const result = await repository.create(dto);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('findAll', () => {
    it('should return all item competences', async () => {
      mockPrismaService.itemCompetences.findMany.mockResolvedValue([]);
      mockPrismaService.itemCompetences.count.mockResolvedValue(0);

      const result = await repository.findAll({}, { id: 1 } as User, {});
      expect(result).toEqual({ data: [], total: 0 });
    });
  });

  describe('update', () => {
    it('should update an item competence', async () => {
      const dto: ItemCompetenceDto = {
        name: 'Updated Test Competence',
        competenceId: 1,
        autoWeight: 50,
        leaderWeight: 50,
        pairsWeight: 0,
        finalWeight: 100,
        rolesId: [1, 2],
      };
      mockPrismaService.rolesItemCompetence.findMany.mockResolvedValue([]);
      mockPrismaService.itemCompetences.update.mockResolvedValue({
        id: 1,
        ...dto,
      });

      const result = await repository.update({ id: 1 }, dto);
      expect(result).toEqual({ id: 1, ...dto, finalWeight: 100 });
    });
  });

  describe('delete', () => {
    it('should delete an item competence', async () => {
      mockPrismaService.itemCompetences.delete.mockResolvedValue(undefined);

      await repository.delete({ id: 1 });
      expect(prisma.itemCompetences.delete).toHaveBeenCalledWith({
        where: { id: 1 },
      });
    });
  });
});
