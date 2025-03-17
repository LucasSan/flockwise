import { Test, TestingModule } from '@nestjs/testing';
import { OrganizationRepository } from './organization.repository';
import { PrismaService } from '@database/prisma.service';
import { OrganizationDto } from '../dto/organization.dto';

describe('OrganizationRepository', () => {
  let repository: OrganizationRepository;
  let prisma: PrismaService;

  const mockPrismaService = {
    organization: {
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
        OrganizationRepository,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    repository = module.get<OrganizationRepository>(OrganizationRepository);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(repository).toBeDefined();
  });

  describe('create', () => {
    it('should create an organization', async () => {
      const dto: OrganizationDto = { name: 'Test Organization' };
      const expectedResult = { id: 1, name: 'Test Organization' };

      mockPrismaService.organization.create.mockResolvedValue(expectedResult);

      const result = await repository.create(dto);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('findAll', () => {
    it('should return all organizations', async () => {
      mockPrismaService.organization.findMany.mockResolvedValue([]);
      mockPrismaService.organization.count.mockResolvedValue(0);

      const result = await repository.findAll({}, {});
      expect(result).toEqual({ data: [], total: 0 });
    });
  });

  describe('findOne', () => {
    it('should return a single organization', async () => {
      const expectedResult = { id: 1, name: 'Test Organization' };
      mockPrismaService.organization.findUnique.mockResolvedValue(
        expectedResult,
      );

      const result = await repository.findOne({ id: 1 });
      expect(result).toEqual(expectedResult);
    });
  });

  describe('update', () => {
    it('should update an organization', async () => {
      const dto = { name: 'Updated Organization' };
      const expectedResult = { id: 1, name: 'Updated Organization' };

      mockPrismaService.organization.update.mockResolvedValue(expectedResult);

      const result = await repository.update({ id: 1 }, dto);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('delete', () => {
    it('should delete an organization', async () => {
      mockPrismaService.organization.delete.mockResolvedValue(undefined);

      await repository.delete({ id: 1 });
      expect(prisma.organization.delete).toHaveBeenCalledWith({
        where: { id: 1 },
      });
    });
  });
});
