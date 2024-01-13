import { Test, TestingModule } from '@nestjs/testing';
import { Prisma } from '@prisma/client';
import { ItemCompetencesService } from './item-competences.service';
import { ItemCompetencesRepository } from '../repository/item-competences.repository';
import { ItemCompetenceDto } from '../dto/item-competence.dto';
import {
  mockFindAllItemCompetences,
  mockFindOneItemCompetence,
} from '../mocks/item-competences.repository.mock';
import { Pagination } from '@common/helpers/pagination';

describe('ItemCompetencesService', () => {
  let service: ItemCompetencesService;
  let repo: ItemCompetencesRepository;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ItemCompetencesService,
        {
          provide: ItemCompetencesRepository,
          useValue: {
            create: jest.fn(),
            findAll: jest.fn(),
            findOne: jest.fn(),
            update: jest.fn(),
            delete: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<ItemCompetencesService>(ItemCompetencesService);
    repo = module.get<ItemCompetencesRepository>(ItemCompetencesRepository);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a item competences', async () => {
    const itemCompetenceDto: ItemCompetenceDto = {
      name: 'Item 1',
      competenceId: 1,
      autoWeight: 1,
      leaderWeight: 1,
      pairsWeight: 1,
    };
    const itemCompetence = mockFindOneItemCompetence();
    jest.spyOn(repo, 'create').mockResolvedValue(itemCompetence);

    expect(await service.create(itemCompetenceDto)).toEqual(itemCompetence);
    expect(repo.create).toHaveBeenCalledTimes(1);
  });

  it('should find all item competences', async () => {
    const itemCompetences = mockFindAllItemCompetences();
    jest
      .spyOn(repo, 'findAll')
      .mockResolvedValue({ data: itemCompetences, total: 1 });

    expect(
      await service.findAll({}, { pagination: new Pagination(0, 10) }),
    ).toEqual({
      data: itemCompetences,
      total: 1,
    });
    expect(repo.findAll).toHaveBeenCalledTimes(1);
  });

  it('should find one item competence', async () => {
    const itemCompetence = mockFindOneItemCompetence();
    const where: Prisma.ItemCompetencesWhereUniqueInput = { id: 1 };
    jest.spyOn(repo, 'findOne').mockResolvedValue(itemCompetence);

    expect(await service.findOne(where)).toEqual(itemCompetence);
    expect(repo.findOne).toHaveBeenCalledTimes(1);
  });

  it('should update a item competence', async () => {
    const itemCompetenceDto: ItemCompetenceDto = {
      name: 'Item 1',
      competenceId: 1,
      autoWeight: 1,
      leaderWeight: 1,
      pairsWeight: 1,
    };
    const itemCompetence = mockFindOneItemCompetence();
    const where: Prisma.ItemCompetencesWhereUniqueInput = { id: 1 };
    jest.spyOn(repo, 'update').mockResolvedValue(itemCompetence);

    expect(await service.update(where, itemCompetenceDto)).toEqual(
      itemCompetence,
    );
    expect(repo.update).toHaveBeenCalledTimes(1);
  });

  it('should delete a item competence', async () => {
    const where: Prisma.ItemCompetencesWhereUniqueInput = {
      id: 1,
    };
    jest.spyOn(repo, 'delete').mockResolvedValue();

    await service.delete(where);
    expect(repo.delete).toHaveBeenCalledTimes(1);
  });
});
