import { Test, TestingModule } from '@nestjs/testing';
import { CompetenceTypesController } from './competence-types.controller';
import { CompetenceTypesService } from '../service/competence-types.service';
import { CompetenceTypesDto } from '../dto/competence-types.dto';
import { User } from '@modules/users/entities/user.entity';
import { Pagination } from '@common/helpers/pagination';

describe('CompetenceTypesController', () => {
  let controller: CompetenceTypesController;
  let service: CompetenceTypesService;

  const mockService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CompetenceTypesController],
      providers: [{ provide: CompetenceTypesService, useValue: mockService }],
    }).compile();

    controller = module.get<CompetenceTypesController>(
      CompetenceTypesController,
    );
    service = module.get<CompetenceTypesService>(CompetenceTypesService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a competence type', async () => {
      const dto: CompetenceTypesDto = { name: 'Soft Skills' };
      const user: User = { id: 1, organizationId: 1 } as User;
      const expectedResult = { id: 1, name: 'Soft Skills' };

      mockService.create.mockResolvedValue(expectedResult);
      mockService.findOne.mockResolvedValue(expectedResult);

      const result = await controller.create(dto, user);
      expect(result).toEqual(expectedResult);
      expect(service.create).toHaveBeenCalledWith(dto, user);
    });
  });

  describe('findAll', () => {
    it('should return all competence types', async () => {
      const user: User = { id: 1, organizationId: 1 } as User;
      const expectedResult = { data: [], total: 0 };

      mockService.findAll.mockResolvedValue(expectedResult);
      const pagination = new Pagination(0, 10);

      const result = await controller.findAll(pagination, user);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('findOne', () => {
    it('should return a single competence type', async () => {
      const expectedResult = { id: 1, name: 'Soft Skills' };

      mockService.findOne.mockResolvedValue(expectedResult);

      const result = await controller.findOne(1);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('update', () => {
    it('should update a competence type', async () => {
      const dto: CompetenceTypesDto = { name: 'Hard Skills' };
      const expectedResult = { id: 1, name: 'Hard Skills' };

      mockService.update.mockResolvedValue(expectedResult);
      mockService.findOne.mockResolvedValue(expectedResult);

      const result = await controller.update(1, dto);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('delete', () => {
    it('should delete a competence type', async () => {
      mockService.delete.mockResolvedValue(undefined);

      await controller.delete(1);
      expect(service.delete).toHaveBeenCalledWith({ id: 1 });
    });
  });
});
