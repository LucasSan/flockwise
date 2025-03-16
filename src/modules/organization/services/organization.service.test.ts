import { Test, TestingModule } from '@nestjs/testing';
import { OrganizationRepository } from '../repository/organization.repository';
import { OrganizationService } from './organization.service';
import { OrganizationDto } from '../dto/organization.dto';
import { Prisma } from '@prisma/client';
import { QueryParams } from '@common/interfaces/reusable';

describe('OrganizationService', () => {
  let service: OrganizationService;
  let repository: OrganizationRepository;

  const mockRepository = {
    create: jest.fn(),
    update: jest.fn(),
    findOne: jest.fn(),
    findAll: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        OrganizationService,
        {
          provide: OrganizationRepository,
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<OrganizationService>(OrganizationService);
    repository = module.get<OrganizationRepository>(OrganizationRepository);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create an Organization', async () => {
    const dto: OrganizationDto = {
      name: 'Acme',
    };
    const expectedResult = { id: 1, ...dto };
    mockRepository.create.mockResolvedValue(expectedResult);
    const result = await service.create(dto);
    expect(result).toEqual(expectedResult);
    expect(repository.create).toHaveBeenCalledWith(dto);
  });

  it('should find all Organizations', async () => {
    const where: Prisma.OrganizationWhereInput = {};
    const queryParams: QueryParams = {};
    const expectedResult = { data: [], total: 0 };
    mockRepository.findAll.mockResolvedValue(expectedResult);
    const result = await service.findAll(where, queryParams);
    expect(result).toEqual(expectedResult);
    expect(repository.findAll).toHaveBeenCalledWith(where, queryParams);
  });

  it('should find one Organization by ID', async () => {
    const where: Prisma.OrganizationWhereUniqueInput = { id: 1 };
    const expectedResult = { id: 1, name: 'Acme' };
    mockRepository.findOne.mockResolvedValue(expectedResult);
    const result = await service.findOne(where);
    expect(result).toEqual(expectedResult);
    expect(repository.findOne).toHaveBeenCalledWith(where);
  });

  it('should update an Organization by ID', async () => {
    const dto: OrganizationDto = { name: 'Acme Test' };
    const where: Prisma.OrganizationWhereUniqueInput = { id: 1 };
    const expectedResult = { id: 1, ...dto };
    mockRepository.update.mockResolvedValue(expectedResult);
    const result = await service.update(where, dto);
    expect(result).toEqual(expectedResult);
    expect(repository.update).toHaveBeenCalledWith(where, dto);
  });

  it('should delete Organization by ID', async () => {
    const where: Prisma.OrganizationWhereUniqueInput = { id: 1 };
    mockRepository.delete.mockResolvedValue(undefined);
    const result = await service.delete(where);
    expect(result).toEqual(undefined);
    expect(repository.delete).toHaveBeenCalledWith(where);
  });
});
