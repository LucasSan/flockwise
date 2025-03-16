import { Test, TestingModule } from '@nestjs/testing';
import { CompetenceTypesRepository } from '../repository/competence-types.repository';
import { CompetenceTypesService } from './competence-types.service';
import { CompetenceTypesDto } from '../dto/competence-types.dto';
import { Prisma } from '@prisma/client';
import { User } from '@modules/users/entities/user.entity';
import { QueryParams } from '@common/interfaces/reusable';

describe('CompetenceTypesService', () => {
  let service: CompetenceTypesService;
  let repository: CompetenceTypesRepository;

  const mockRepository = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CompetenceTypesService,
        {
          provide: CompetenceTypesRepository,
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<CompetenceTypesService>(CompetenceTypesService);
    repository = module.get<CompetenceTypesRepository>(
      CompetenceTypesRepository,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a competence type', async () => {
    const dto: CompetenceTypesDto = {
      name: 'Test Competence Type',
    };
    const expectedResult = { id: 1, name: 'Test Competence Type' };
    const user: User = { id: 1, organizationId: 1 } as User;
    mockRepository.create.mockResolvedValue(expectedResult);

    const result = await service.create(dto, user);
    expect(result).toEqual(expectedResult);
    expect(repository.create).toHaveBeenCalledWith(dto, user);
  });

  it('should find all competence type', async () => {
    const where: Prisma.CompetenceTypeWhereInput = {};
    const user: User = { id: 1, organizationId: 1 } as User;
    const queryParams: QueryParams = {};
    const expectedResult = { data: [], total: 0 };
    mockRepository.findAll.mockResolvedValue(expectedResult);

    const result = await service.findAll(where, user, queryParams);
    expect(result).toEqual(expectedResult);
    expect(repository.findAll).toHaveBeenCalledWith(where, user, queryParams);
  });

  it('should find a competence type by ID', async () => {
    const where: Prisma.CompetenceTypeWhereUniqueInput = { id: 1 };
    const expectedResult = { id: 1 };
    mockRepository.findOne.mockResolvedValue(expectedResult);

    const result = await service.findOne(where);
    expect(result).toEqual(expectedResult);
    expect(repository.findOne).toHaveBeenCalledWith(where);
  });

  it('should update a competence type', async () => {
    const where: Prisma.CompetenceTypeWhereUniqueInput = { id: 1 };
    const dto: CompetenceTypesDto = { name: 'New Competence Type' };
    const expectedResult = { id: 1, name: 'New Competence Type' };
    mockRepository.update.mockResolvedValue(expectedResult);

    const result = await service.update(where, dto);
    expect(result).toEqual(expectedResult);
    expect(repository.update).toHaveBeenCalledWith(where, dto);
  });

  it('should delete a competence type', async () => {
    const where: Prisma.CompetenceTypeWhereUniqueInput = { id: 1 };
    mockRepository.delete.mockResolvedValue(undefined);

    await service.delete(where);
    expect(repository.delete).toHaveBeenCalledWith(where);
  });
});
