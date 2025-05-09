import { Test, TestingModule } from '@nestjs/testing';
import { ItemCompetencesController } from './item-competences.controller';
import { ItemCompetencesService } from '../services/item-competences.service';
import { ItemCompetenceDto } from '../dto/item-competence.dto';
import { ItemCompetenceResponseDto } from '../dto/item-competenceResponse.dto';
import { User } from '@modules/users/entities/user.entity';
import { Pagination } from '@common/helpers/pagination';

describe('ItemCompetencesController', () => {
  let controller: ItemCompetencesController;
  let service: ItemCompetencesService;

  const mockService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ItemCompetencesController],
      providers: [{ provide: ItemCompetencesService, useValue: mockService }],
    }).compile();

    controller = module.get<ItemCompetencesController>(
      ItemCompetencesController,
    );
    service = module.get<ItemCompetencesService>(ItemCompetencesService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create an item competence', async () => {
      const dto: ItemCompetenceDto = {
        name: 'Skill A',
        competenceId: 1,
        finalWeight: 100,
      };
      const expectedResult: ItemCompetenceResponseDto = {
        id: 1,
        name: 'Skill A',
      };

      mockService.create.mockResolvedValue(expectedResult);
      mockService.findOne.mockResolvedValue(expectedResult);
      const user: User = { id: 1, organizationId: 1 } as User;
      const result = await controller.create(dto, user);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('findAll', () => {
    it('should return all item competences', async () => {
      const user: User = { id: 1, organizationId: 1 } as User;
      const expectedResult = { data: [], total: 0 };

      mockService.findAll.mockResolvedValue(expectedResult);
      const pagination = new Pagination(0, 10);
      const result = await controller.findAll(pagination, user);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('findOne', () => {
    it('should return an item competence', async () => {
      const expectedResult: ItemCompetenceResponseDto = {
        id: 1,
        name: 'Skill A',
      };

      mockService.findOne.mockResolvedValue(expectedResult);

      const result = await controller.findOne(1);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('update', () => {
    it('should update an item competence', async () => {
      const dto: ItemCompetenceDto = {
        name: 'Updated Skill A',
        competenceId: 1,
        finalWeight: 100,
      };
      const expectedResult: ItemCompetenceResponseDto = {
        id: 1,
        name: 'Updated Skill A',
      };

      mockService.update.mockResolvedValue(expectedResult);
      mockService.findOne.mockResolvedValue(expectedResult);

      const result = await controller.update(1, dto);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('delete', () => {
    it('should delete an item competence', async () => {
      mockService.delete.mockResolvedValue(undefined);

      await controller.delete(1);
      expect(service.delete).toHaveBeenCalledWith({ id: 1 });
    });
  });
});
