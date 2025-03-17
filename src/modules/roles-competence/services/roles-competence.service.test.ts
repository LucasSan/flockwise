import { Prisma } from '@prisma/client';
import { RolesCompetenceDto } from '../dto/roles-competence.dto';
import { RolesCompetenceRepository } from '../repository/roles-competence.repository';
import { RolesCompetenceService } from './roles-competence.service';
import { Test, TestingModule } from '@nestjs/testing';
import { QueryParams } from '@common/interfaces/reusable';

describe('RolesCompetenceService', () => {
  let service: RolesCompetenceService;
  let repository: RolesCompetenceRepository;

  const mockRepository = {
    create: jest.fn(),
    update: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RolesCompetenceService,
        {
          provide: RolesCompetenceRepository,
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<RolesCompetenceService>(RolesCompetenceService);
    repository = module.get<RolesCompetenceRepository>(
      RolesCompetenceRepository,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a role competence', async () => {
    const dto: RolesCompetenceDto = {
      competenceId: 1,
      roleId: 1,
      itemCompetenceId: [1],
    };
    const expectedResult = { id: 1, ...dto };
    mockRepository.create.mockResolvedValue(expectedResult);
    const result = await service.create(dto);
    expect(result).toEqual(expectedResult);
    expect(repository.create).toHaveBeenCalledWith(dto);
  });

  it('should find all role competences', async () => {
    const where: Prisma.RolesCompetenceWhereInput = {};
    const queryParams: QueryParams = {};
    const expectedResult = { data: [], total: 0 };
    mockRepository.findAll.mockResolvedValue(expectedResult);
    const result = await service.findAll(where, queryParams);
    expect(result).toEqual(expectedResult);
    expect(repository.findAll).toHaveBeenCalledWith(where, queryParams);
  });

  it('should find one role competence by ID', async () => {
    const where: Prisma.RolesCompetenceWhereUniqueInput = { id: 1 };
    const expectedResult = {
      id: 1,
      competenceId: 1,
      roleId: 1,
      itemCompetenceId: [1],
    };
    mockRepository.findOne.mockResolvedValue(expectedResult);
    const result = await service.findOne(where);
    expect(result).toEqual(expectedResult);
    expect(repository.findOne).toHaveBeenCalledWith(where);
  });

  it('should update a role competence by ID', async () => {
    const where: Prisma.RolesCompetenceWhereUniqueInput = { id: 1 };
    const dto: RolesCompetenceDto = {
      itemCompetenceId: [2],
      competenceId: 2,
      roleId: 2,
    };
    const expectedResult = { id: 1, ...dto };
    mockRepository.update.mockResolvedValue(expectedResult);
    const result = await service.update(where, dto);
    expect(result).toEqual(expectedResult);
    expect(repository.update).toHaveBeenCalledWith(where, dto);
  });

  it('should delete a role competence', async () => {
    const where: Prisma.RolesCompetenceWhereUniqueInput = { id: 1 };
    mockRepository.delete.mockResolvedValue(undefined);
    const result = await service.delete(where);
    expect(result).toEqual(undefined);
    expect(repository.delete).toHaveBeenCalledWith(where);
  });
});
