import { Test, TestingModule } from '@nestjs/testing';
import { EvaluationTypesController } from './evaluation-types.controller';
import { EvaluationTypesService } from '../services/evaluation-types.service';
import { EvaluationTypeDto } from '../dto/evaluation-type.dto';
import { User } from '../../users/entities/user.entity';
import { EvaluationTypeResponseDto } from '../dto/evaluation-typeResponse.dto';
import { Pagination } from '@common/helpers/pagination';
import { EvaluationTypeEnum } from '@prisma/client';

describe('EvaluationTypesController', () => {
  let controller: EvaluationTypesController;
  let service: EvaluationTypesService;

  const mockService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EvaluationTypesController],
      providers: [{ provide: EvaluationTypesService, useValue: mockService }],
    }).compile();

    controller = module.get<EvaluationTypesController>(
      EvaluationTypesController,
    );
    service = module.get<EvaluationTypesService>(EvaluationTypesService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create an evaluation type', async () => {
      const dto: EvaluationTypeDto = { name: 'AUTO', weight: 100 };
      const user: User = { id: 1, organizationId: 1 } as User;
      const expectedResult: EvaluationTypeResponseDto = {
        id: 1,
        name: EvaluationTypeEnum.AUTO,
        weight: 100,
      };

      mockService.create.mockResolvedValue(expectedResult);
      mockService.findOne.mockResolvedValue(expectedResult);
      const result = await controller.create(dto, user);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('findAll', () => {
    it('should return all evaluation types', async () => {
      const user: User = { id: 1, organizationId: 1 } as User;
      const expectedResult = { data: [], total: 0 };

      mockService.findAll.mockResolvedValue(expectedResult);
      const pagination = new Pagination(0, 10);
      const result = await controller.findAll(pagination, user);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('findOne', () => {
    it('should return an evaluation type by id', async () => {
      const expectedResult: EvaluationTypeResponseDto = {
        id: 1,
        name: 'AUTO',
        weight: 100,
      };

      mockService.findOne.mockResolvedValue(expectedResult);

      const result = await controller.findOne(1, { id: 1 } as User);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('update', () => {
    it('should update an evaluation type', async () => {
      const dto: EvaluationTypeDto = {
        name: EvaluationTypeEnum.AUTO,
        weight: 80,
      };
      const expectedResult: EvaluationTypeResponseDto = {
        id: 1,
        name: EvaluationTypeEnum.AUTO,
        weight: 80,
      };
      const user: User = { id: 1, organizationId: 1 } as User;

      mockService.findOne.mockResolvedValue(expectedResult);
      const result = await controller.update(1, dto, user);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('delete', () => {
    it('should delete an evaluation type', async () => {
      mockService.delete.mockResolvedValue(undefined);

      await controller.delete(1, { id: 1 } as User);
      expect(service.delete).toHaveBeenCalledWith({ id: 1 }, { id: 1 } as User);
    });
  });
});
