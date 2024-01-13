import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { ItemCompetencesController } from './item-competences.controller';
import { ItemCompetencesService } from '../services/item-competences.service';
import { ItemCompetenceDto } from '../dto/item-competence.dto';
import {
  mockFindAllItemCompetences,
  mockFindOneItemCompetence,
} from '../mocks/item-competences.repository.mock';
import { Pagination } from '@common/helpers/pagination';

describe('ItemCompetencesController', () => {
  let controller: ItemCompetencesController;
  let service: ItemCompetencesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ItemCompetencesController],
      providers: [
        {
          provide: ItemCompetencesService,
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

    controller = module.get<ItemCompetencesController>(
      ItemCompetencesController,
    );
    service = module.get<ItemCompetencesService>(ItemCompetencesService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create a item competence', async () => {
    const itemCompetenceDto: ItemCompetenceDto = {
      name: 'Item 1',
      competenceId: 1,
      autoWeight: 1,
      leaderWeight: 1,
      pairsWeight: 1,
    };
    const itemCompetenceResponseDto = mockFindOneItemCompetence();
    jest.spyOn(service, 'create').mockResolvedValue(itemCompetenceResponseDto);
    jest.spyOn(service, 'findOne').mockResolvedValue(itemCompetenceResponseDto);

    expect(await controller.create(itemCompetenceDto)).toEqual(
      itemCompetenceResponseDto,
    );
    expect(service.create).toHaveBeenCalledTimes(1);
  });

  it('should find all item competences', async () => {
    const itemCompetences = mockFindAllItemCompetences();
    jest
      .spyOn(service, 'findAll')
      .mockResolvedValue({ data: itemCompetences, total: 1 });
    const pagination = new Pagination(0, 10);
    expect(await controller.findAll(pagination)).toEqual({
      data: itemCompetences,
      total: 1,
    });
    expect(service.findAll).toHaveBeenCalled();
  });

  it('should find one item competence', async () => {
    const itemCompetence = mockFindOneItemCompetence();
    const id = 1;
    jest.spyOn(service, 'findOne').mockResolvedValue(itemCompetence);

    expect(await controller.findOne(id)).toEqual(itemCompetence);
    expect(service.findOne).toHaveBeenCalledTimes(1);
  });

  it('should throw an error when a item competence is not found', async () => {
    const id = 1;
    jest.spyOn(service, 'findOne').mockImplementation(() => {
      throw new NotFoundException();
    });

    try {
      await controller.findOne(id);
    } catch (e) {
      expect(e).toBeInstanceOf(NotFoundException);
    }
    expect(service.findOne).toHaveBeenCalledTimes(1);
  });

  it('should update a item competence', async () => {
    const itemCompetenceDto: ItemCompetenceDto = {
      name: 'Item 1',
      competenceId: 1,
      autoWeight: 1,
      leaderWeight: 1,
      pairsWeight: 1,
    };
    const itemCompetenceResponseDto = mockFindOneItemCompetence();
    const id = 1;
    jest.spyOn(service, 'update').mockResolvedValue(itemCompetenceResponseDto);
    jest.spyOn(service, 'findOne').mockResolvedValue(itemCompetenceResponseDto);

    expect(await controller.update(id, itemCompetenceDto)).toEqual(
      itemCompetenceResponseDto,
    );
    expect(service.update).toHaveBeenCalledTimes(1);
  });

  it('should delete a item competence', async () => {
    const id = 1;
    jest.spyOn(service, 'delete').mockResolvedValue();

    await controller.delete(id);
    expect(service.delete).toHaveBeenCalledTimes(1);
  });
});
