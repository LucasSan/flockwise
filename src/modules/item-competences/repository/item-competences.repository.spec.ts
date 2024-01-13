import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '@database/prisma.service';
import { Prisma } from '@prisma/client';
import { ItemCompetencesRepository } from './item-competences.repository';
import { ItemCompetenceDto } from '../dto/item-competence.dto';
import {
  mockFindAllItemCompetences,
  mockFindOneItemCompetence,
} from '../mocks/item-competences.repository.mock';

describe('ItemCompetencesRepository', () => {
  let repository: ItemCompetencesRepository;
  let prisma: PrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ItemCompetencesRepository,
        {
          provide: PrismaService,
          useValue: {
            itemCompetences: {
              create: jest.fn(),
              findMany: jest.fn(),
              findUnique: jest.fn(),
              update: jest.fn(),
              delete: jest.fn(),
              count: jest.fn(() => 1),
            },
          },
        },
      ],
    }).compile();

    repository = module.get<ItemCompetencesRepository>(
      ItemCompetencesRepository,
    );
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(repository).toBeDefined();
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
    jest
      .spyOn(prisma.itemCompetences, 'create')
      .mockResolvedValue(itemCompetence);

    expect(await repository.create(itemCompetenceDto)).toEqual(itemCompetence);
    expect(prisma.itemCompetences.create).toHaveBeenCalledWith({
      data: itemCompetenceDto,
    });
  });

  it('should find all item competences', async () => {
    const itemCompetences = mockFindAllItemCompetences();
    const where: Prisma.ItemCompetencesWhereInput = { id: 1 };
    jest
      .spyOn(prisma.itemCompetences, 'findMany')
      .mockResolvedValue(itemCompetences);

    expect(await repository.findAll(where)).toEqual({
      data: itemCompetences,
      total: 1,
    });
    expect(prisma.itemCompetences.findMany).toHaveBeenCalledTimes(1);
  });

  it('should find one item competences', async () => {
    const itemCompetence = mockFindOneItemCompetence();
    const where: Prisma.ItemCompetencesWhereUniqueInput = { id: 1 };
    jest
      .spyOn(prisma.itemCompetences, 'findUnique')
      .mockResolvedValue(itemCompetence);

    expect(await repository.findOne(where)).toEqual(itemCompetence);
    expect(prisma.itemCompetences.findUnique).toHaveBeenCalledTimes(1);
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
    jest
      .spyOn(prisma.itemCompetences, 'update')
      .mockResolvedValue(itemCompetence);

    expect(await repository.update(where, itemCompetenceDto)).toEqual(
      itemCompetence,
    );
    expect(prisma.itemCompetences.update).toHaveBeenCalledWith({
      where,
      data: itemCompetenceDto,
    });
  });

  it('should delete a item competence', async () => {
    const where: Prisma.ItemCompetencesWhereUniqueInput = { id: 1 };
    jest
      .spyOn(prisma.itemCompetences, 'delete')
      .mockResolvedValue(mockFindOneItemCompetence());

    await repository.delete(where);
    expect(prisma.itemCompetences.delete).toHaveBeenCalledWith({ where });
  });
});
