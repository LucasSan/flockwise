import { Test, TestingModule } from '@nestjs/testing';
import { CompetencesRepository } from './competences.repository';
import { PrismaService } from '@database/prisma.service';
import { CompetenceDto } from '../dto/competence.dto';
import { User } from '@modules/users/entities/user.entity';

describe('CompetencesRepository', () => {
  let repository: CompetencesRepository;
  let prisma: PrismaService;

  const mockPrismaService = {
    competences: {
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
        CompetencesRepository,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    repository = module.get<CompetencesRepository>(CompetencesRepository);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(repository).toBeDefined();
  });

  describe('create', () => {
    it('should create a competence', async () => {
      const dto: CompetenceDto = { name: 'New Competence' };
      const expectedResult = { id: 1, name: 'New Competence' };

      mockPrismaService.competences.create.mockResolvedValue(expectedResult);

      const result = await repository.create(dto);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('findAll', () => {
    it('should return all competences', async () => {
      const expectedResult = { data: [], total: 0 };
      mockPrismaService.competences.findMany.mockResolvedValue([]);
      mockPrismaService.competences.count.mockResolvedValue(0);

      const result = await repository.findAll({}, { id: 1 } as User);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('findOne', () => {
    it('should return a single competence', async () => {
      const expectedResultFindUnique = {
        id: 1,
        name: 'Competence',
        rolesCompetence: [{ roles: [] }],
      };
      mockPrismaService.competences.findUnique.mockResolvedValue(
        expectedResultFindUnique,
      );

      const expectedResult = {
        id: 1,
        name: 'Competence',
        roles: [[]],
      };

      const result = await repository.findOne({ id: 1 });
      expect(result).toEqual(expectedResult);
    });
  });

  describe('update', () => {
    it('should update a competence', async () => {
      const expectedResult = { id: 1, name: 'Updated Competence' };
      mockPrismaService.competences.update.mockResolvedValue(expectedResult);

      const result = await repository.update(
        { id: 1 },
        { name: 'Updated Competence' },
      );
      expect(result).toEqual(expectedResult);
    });
  });

  describe('delete', () => {
    it('should delete a competence', async () => {
      mockPrismaService.competences.delete.mockResolvedValue(undefined);

      await repository.delete({ id: 1 });
      expect(prisma.competences.delete).toHaveBeenCalledWith({
        where: { id: 1 },
      });
    });
  });
});
