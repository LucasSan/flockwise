import { Test, TestingModule } from '@nestjs/testing';
import { EvaluationCyclesController } from './evaluation-cycles.controller';
import { EvaluationCyclesService } from '../services/evaluation-cycles.service';
import { EvaluationCycleDto } from '../dto/evaluation-cycle.dto';
import { User } from '../../users/entities/user.entity';
import { Pagination } from '@common/helpers/pagination';

describe('EvaluationCyclesController', () => {
  let controller: EvaluationCyclesController;
  let service: EvaluationCyclesService;

  const mockService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    findEvaluationsByEvaluationCycleId: jest.fn(),
    getStats: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EvaluationCyclesController],
      providers: [{ provide: EvaluationCyclesService, useValue: mockService }],
    }).compile();

    controller = module.get<EvaluationCyclesController>(
      EvaluationCyclesController,
    );
    service = module.get<EvaluationCyclesService>(EvaluationCyclesService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create an evaluation cycle', async () => {
      const dto: EvaluationCycleDto = {
        name: 'Evaluation Cycle',
        description: 'Description',
        cycleEndAt: new Date(),
        cycleStartAt: new Date(),
        scoreRangeName: 'Score Range',
      };
      const user: User = { id: 1, organizationId: 1 } as User;
      const expectedResult = { id: 1, ...dto };

      mockService.create.mockResolvedValue(expectedResult);
      mockService.findOne.mockResolvedValue(expectedResult);

      const result = await controller.create(dto, user);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('findAll', () => {
    it('should return all evaluation cycles', async () => {
      const user: User = { id: 1, organizationId: 1 } as User;
      const expectedResult = { data: [], total: 0 };

      mockService.findAll.mockResolvedValue(expectedResult);
      const pagination = new Pagination(0, 10);
      const result = await controller.findAll(pagination, user);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('findOne', () => {
    it('should return an evaluation cycle by id', async () => {
      const user: User = { id: 1, organizationId: 1 } as User;
      const expectedResult = { id: 1, name: 'Evaluation Cycle' };

      mockService.findOne.mockResolvedValue(expectedResult);

      const result = await controller.findOne(1, user);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('update', () => {
    it('should update an evaluation cycle', async () => {
      const user: User = { id: 1, organizationId: 1 } as User;
      const dto: EvaluationCycleDto = {
        name: 'Updated Evaluation Cycle',
        description: 'Description',
        cycleEndAt: new Date(),
        cycleStartAt: new Date(),
        scoreRangeName: 'Score Range',
      };
      const expectedResult = { id: 1, ...dto };
      mockService.findOne.mockResolvedValue(expectedResult);

      const result = await controller.update(1, dto, user);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('delete', () => {
    it('should delete an evaluation cycle', async () => {
      mockService.delete.mockResolvedValue(undefined);

      await controller.delete(1);
      expect(service.delete).toHaveBeenCalledWith({ id: 1 });
    });
  });
});
