import { Test, TestingModule } from '@nestjs/testing';
import { CompetenceTypesRepository } from './competence-types.repository';
import { PrismaService } from '@database/prisma.service';
import { User } from '@modules/users/entities/user.entity';
import { CompetenceTypesDto } from '../dto/competence-types.dto';

describe('CompetenceTypesRepository', () => {
  let repository: CompetenceTypesRepository;
  let prisma: PrismaService;

  const mockPrismaService = {
    competenceType: {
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
        CompetenceTypesRepository,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    repository = module.get<CompetenceTypesRepository>(
      CompetenceTypesRepository,
    );
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(repository).toBeDefined();
  });

  describe('create', () => {
    it('should create a competence type', async () => {
      const dto: CompetenceTypesDto = { name: 'New Competence Type' };
      const user: User = { id: 1, organizationId: 1 } as User;
      const expectedResult = { id: 1, name: 'New Competence Type' };

      mockPrismaService.competenceType.create.mockResolvedValue(expectedResult);

      const result = await repository.create(dto, user);
      expect(result).toEqual(expectedResult);
      expect(prisma.competenceType.create).toHaveBeenCalledWith({
        data: { ...dto, organizationId: user.organizationId },
      });
    });
  });

  describe('findAll', () => {
    it('should return all competence types', async () => {
      const expectedResult = { data: [], total: 0 };
      mockPrismaService.competenceType.findMany.mockResolvedValue([]);
      mockPrismaService.competenceType.count.mockResolvedValue(0);

      const result = await repository.findAll({}, { id: 1 } as User);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('findOne', () => {
    it('should return a single competence type', async () => {
      const expectedResult = { id: 1, name: 'Competence Type' };
      mockPrismaService.competenceType.findUnique.mockResolvedValue(
        expectedResult,
      );

      const result = await repository.findOne({ id: 1 });
      expect(result).toEqual(expectedResult);
    });
  });

  describe('update', () => {
    it('should update a competence type', async () => {
      const expectedResult = { id: 1, name: 'Updated Competence Type' };
      mockPrismaService.competenceType.update.mockResolvedValue(expectedResult);

      const result = await repository.update(
        { id: 1 },
        { name: 'Updated Competence Type' },
      );
      expect(result).toEqual(expectedResult);
    });
  });

  describe('delete', () => {
    it('should delete a competence type', async () => {
      mockPrismaService.competenceType.delete.mockResolvedValue(undefined);

      await repository.delete({ id: 1 });
      expect(prisma.competenceType.delete).toHaveBeenCalledWith({
        where: { id: 1 },
      });
    });
  });
});
