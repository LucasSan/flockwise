import { Test, TestingModule } from '@nestjs/testing';
import { RolesCompetenceRepository } from './roles-competence.repository';
import { PrismaService } from '@database/prisma.service';
import { RolesCompetenceDto } from '../dto/roles-competence.dto';

describe('RolesCompetenceRepository', () => {
  let repository: RolesCompetenceRepository;
  let prisma: PrismaService;

  const mockPrismaService = {
    rolesCompetence: {
      create: jest.fn(),
      findMany: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      count: jest.fn(),
    },
    rolesItemCompetence: {
      create: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RolesCompetenceRepository,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    repository = module.get<RolesCompetenceRepository>(
      RolesCompetenceRepository,
    );
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(repository).toBeDefined();
  });

  describe('create', () => {
    it('should create a roles competence', async () => {
      const dto: RolesCompetenceDto = {
        competenceId: 1,
        roleId: 1,
        itemCompetenceId: [1, 2],
      };

      const expectedResult = { id: 1, competenceId: 1, roleId: 1 };

      mockPrismaService.rolesCompetence.create.mockResolvedValue(
        expectedResult,
      );
      mockPrismaService.rolesItemCompetence.create.mockResolvedValue(undefined);

      const result = await repository.create(dto);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('findAll', () => {
    it('should return all roles competences', async () => {
      mockPrismaService.rolesCompetence.findMany.mockResolvedValue([]);
      mockPrismaService.rolesCompetence.count.mockResolvedValue(0);

      const result = await repository.findAll({}, {});
      expect(result).toEqual({ data: [], total: 0 });
    });
  });

  describe('findOne', () => {
    it('should return a single roles competence', async () => {
      const expectedResult = { id: 1, competenceId: 1, roleId: 1 };

      mockPrismaService.rolesCompetence.findUnique.mockResolvedValue(
        expectedResult,
      );

      const result = await repository.findOne({ id: 1 });
      expect(result).toEqual(expectedResult);
    });
  });

  describe('update', () => {
    it('should update a roles competence', async () => {
      const dto: RolesCompetenceDto = {
        competenceId: 1,
        roleId: 1,
        itemCompetenceId: [1],
      };
      const expectedResult = { id: 1, competenceId: 1, roleId: 1 };

      mockPrismaService.rolesCompetence.update.mockResolvedValue(
        expectedResult,
      );

      const result = await repository.update({ id: 1 }, dto);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('delete', () => {
    it('should delete a roles competence', async () => {
      mockPrismaService.rolesCompetence.delete.mockResolvedValue(undefined);

      await repository.delete({ id: 1 });
      expect(prisma.rolesCompetence.delete).toHaveBeenCalledWith({
        where: { id: 1 },
      });
    });
  });
});
