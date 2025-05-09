import { Test, TestingModule } from '@nestjs/testing';
import { ItemCompetencesRepository } from '../repository/item-competences.repository';
import { ItemCompetencesService } from './item-competences.service';
import { ItemCompetenceDto } from '../dto/item-competence.dto';
import { User } from '@modules/users/entities/user.entity';
import { Prisma } from '@prisma/client';
import { QueryParams } from '@common/interfaces/reusable';

describe('ItemCompetencesService', () => {
  let service: ItemCompetencesService;
  let repository: ItemCompetencesRepository;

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
        ItemCompetencesService,
        {
          provide: ItemCompetencesRepository,
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<ItemCompetencesService>(ItemCompetencesService);
    repository = module.get<ItemCompetencesRepository>(
      ItemCompetencesRepository,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create an Item Competence', async () => {
    const dto: ItemCompetenceDto = {
      name: 'Test Item Competence',
      competenceId: 1,
      finalWeight: 100,
      autoWeight: 100,
      leaderWeight: 0,
      pairsWeight: 0,
      rolesId: [1],
    };
    const expectedResult = { id: 1, ...dto };
    mockRepository.create.mockResolvedValue(expectedResult);
    const user: User = { id: 1, organizationId: 1 } as User;
    const result = await service.create(dto, user);
    expect(result).toEqual(expectedResult);
    expect(repository.create).toHaveBeenCalledWith(dto);
  });

  it('should find all Item Competences', async () => {
    const where: Prisma.ItemCompetencesWhereInput = {};
    const user: User = { id: 1, organizationId: 1 } as User;
    const queryParams: QueryParams = {};
    const expectedResult = { data: [], total: 0 };
    mockRepository.findAll.mockResolvedValue(expectedResult);
    const result = await service.findAll(where, user, queryParams);
    expect(result).toEqual(expectedResult);
    expect(repository.findAll).toHaveBeenCalledWith(where, user, queryParams);
  });

  it('should find one Item Competence by ID', async () => {
    const where: Prisma.ItemCompetencesWhereUniqueInput = { id: 1 };
    const expectedResult = {
      id: 1,
      name: 'Test Item Competence',
      competenceId: 1,
      finalWeight: 100,
      autoWeight: 100,
      leaderWeight: 0,
      pairsWeight: 0,
      rolesId: [1],
    };
    mockRepository.findOne.mockResolvedValue(expectedResult);
    const result = await service.findOne(where);
    expect(result).toEqual(expectedResult);
    expect(repository.findOne).toHaveBeenCalledWith(where);
  });

  it('should update an Item Competences by ID', async () => {
    const where: Prisma.ItemCompetencesWhereUniqueInput = { id: 1 };
    const dto: ItemCompetenceDto = {
      name: 'New Test Item Competence',
      competenceId: 2,
      finalWeight: 100,
      autoWeight: 0,
      leaderWeight: 100,
      pairsWeight: 0,
      rolesId: [1],
    };
    const expectedResult = { id: 1, ...dto };
    mockRepository.update.mockResolvedValue(expectedResult);
    const result = await service.update(where, dto);
    expect(result).toEqual(expectedResult);
    expect(repository.update).toHaveBeenCalledWith(where, dto);
  });

  it('should delete Item Competence by ID', async () => {
    const where: Prisma.ItemCompetencesWhereUniqueInput = { id: 1 };
    mockRepository.delete.mockResolvedValue(undefined);
    const result = await service.delete(where);
    expect(result).toEqual(undefined);
    expect(repository.delete).toHaveBeenCalledWith(where);
  });
});
