import { Test, TestingModule } from '@nestjs/testing';
import { CompetencesService } from './competences.service';
import { CompetencesRepository } from '../repository/competences.repository';
import { Prisma } from '@prisma/client';
import { CompetenceDto } from '../dto/competence.dto';
import { User } from '@modules/users/entities/user.entity';
import { QueryParams } from '@common/interfaces/reusable';

describe('CompetencesService', () => {
  let service: CompetencesService;
  let repository: CompetencesRepository;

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
        CompetencesService,
        {
          provide: CompetencesRepository,
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<CompetencesService>(CompetencesService);
    repository = module.get<CompetencesRepository>(CompetencesRepository);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a competence', async () => {
    const dto: CompetenceDto = { name: 'Test Competence' };
    const expectedResult = { id: 1, name: 'Test Competence' };
    mockRepository.create.mockResolvedValue(expectedResult);
    const user: User = { id: 1, organizationId: 1 } as User;

    const result = await service.create(dto, user);
    expect(result).toEqual(expectedResult);
    expect(repository.create).toHaveBeenCalledWith(dto);
  });

  it('should find all competences', async () => {
    const where: Prisma.CompetencesWhereInput = {};
    const user: User = { id: 1, organizationId: 1 } as User;
    const queryParams: QueryParams = {};
    const expectedResult = { data: [], total: 0 };
    mockRepository.findAll.mockResolvedValue(expectedResult);

    const result = await service.findAll(where, user, queryParams);
    expect(result).toEqual(expectedResult);
    expect(repository.findAll).toHaveBeenCalledWith(where, user, queryParams);
  });

  it('should find a competence by ID', async () => {
    const where: Prisma.CompetencesWhereUniqueInput = { id: 1 };
    const expectedResult = { id: 1, name: 'Test Competence' };
    mockRepository.findOne.mockResolvedValue(expectedResult);

    const result = await service.findOne(where);
    expect(result).toEqual(expectedResult);
    expect(repository.findOne).toHaveBeenCalledWith(where);
  });

  it('should update a competence', async () => {
    const where: Prisma.CompetencesWhereUniqueInput = { id: 1 };
    const dto: CompetenceDto = { name: 'Updated Competence' };
    const expectedResult = { id: 1, name: 'Updated Competence' };
    mockRepository.update.mockResolvedValue(expectedResult);

    const result = await service.update(where, dto);
    expect(result).toEqual(expectedResult);
    expect(repository.update).toHaveBeenCalledWith(where, dto);
  });

  it('should delete a competence', async () => {
    const where: Prisma.CompetencesWhereUniqueInput = { id: 1 };
    mockRepository.delete.mockResolvedValue(undefined);

    await service.delete(where);
    expect(repository.delete).toHaveBeenCalledWith(where);
  });
});
