import { Test, TestingModule } from '@nestjs/testing';
import { CompetencesController } from './competences.controller';
import { CompetencesService } from '../services/competences.service';
import { CompetenceDto } from '../dto/competence.dto';
import { CompetenceResponseDto } from '../dto/competenceReponse.dto';
import { User } from '@modules/users/entities/user.entity';
import { Pagination } from '@common/helpers/pagination';

describe('CompetencesController', () => {
  let controller: CompetencesController;
  let service: CompetencesService;

  const mockService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CompetencesController],
      providers: [{ provide: CompetencesService, useValue: mockService }],
    }).compile();

    controller = module.get<CompetencesController>(CompetencesController);
    service = module.get<CompetencesService>(CompetencesService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a competence', async () => {
      const dto: CompetenceDto = { name: 'Technical Skills' };
      const expectedResult: CompetenceResponseDto = {
        id: 1,
        name: 'Technical Skills',
        roles: [
          {
            id: 1,
            name: 'Admin',
          },
        ],
        itemCompetences: [
          {
            id: 1,
            name: 'Item 1',
          },
        ],
        competenceType: {
          id: 1,
          name: 'Soft Skills',
        },
      };

      mockService.create.mockResolvedValue(expectedResult);
      mockService.findOne.mockResolvedValue(expectedResult);
      const user: User = { id: 1, organizationId: 1 } as User;

      const result = await controller.create(dto, user);
      expect(result).toEqual(expectedResult);
      expect(service.create).toHaveBeenCalledWith(dto);
    });
  });

  describe('findAll', () => {
    it('should return all competences', async () => {
      const user: User = { id: 1, organizationId: 1 } as User;
      const expectedResult = { data: [], total: 0 };

      mockService.findAll.mockResolvedValue(expectedResult);
      const pagination = new Pagination(0, 10);

      const result = await controller.findAll(pagination, user);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('findOne', () => {
    it('should return a single competence', async () => {
      const expectedResult: CompetenceResponseDto = {
        id: 1,
        name: 'Technical Skills',
        roles: [
          {
            id: 1,
            name: 'Admin',
          },
        ],
        itemCompetences: [
          {
            id: 1,
            name: 'Item 1',
          },
        ],
        competenceType: {
          id: 1,
          name: 'Soft Skills',
        },
      };

      mockService.findOne.mockResolvedValue(expectedResult);

      const result = await controller.findOne(1);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('update', () => {
    it('should update a competence', async () => {
      const dto: CompetenceDto = { name: 'Updated Skills' };
      const expectedResult: CompetenceResponseDto = {
        id: 1,
        name: 'Technical Skills',
        roles: [
          {
            id: 1,
            name: 'Admin',
          },
        ],
        itemCompetences: [
          {
            id: 1,
            name: 'Item 1',
          },
        ],
        competenceType: {
          id: 1,
          name: 'Soft Skills',
        },
      };

      mockService.update.mockResolvedValue(expectedResult);
      mockService.findOne.mockResolvedValue(expectedResult);

      const result = await controller.update(1, dto);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('delete', () => {
    it('should delete a competence', async () => {
      mockService.delete.mockResolvedValue(undefined);

      await controller.delete(1);
      expect(service.delete).toHaveBeenCalledWith({ id: 1 });
    });
  });
});
