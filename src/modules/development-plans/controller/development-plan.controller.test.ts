import { Test, TestingModule } from '@nestjs/testing';
import { DevelopmentPlanController } from './development-plan.controller';
import { DevelopmentPlanService } from '../services/development-plan.service';
import { DevelopmentPlanDto } from '../dto/development-plan.dto';
import { User } from '@modules/users/entities/user.entity';
import { Pagination } from '@common/helpers/pagination';

describe('DevelopmentPlanController', () => {
  let controller: DevelopmentPlanController;
  let service: DevelopmentPlanService;

  const mockService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    approveDevelopmentPlan: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DevelopmentPlanController],
      providers: [{ provide: DevelopmentPlanService, useValue: mockService }],
    }).compile();

    controller = module.get<DevelopmentPlanController>(
      DevelopmentPlanController,
    );
    service = module.get<DevelopmentPlanService>(DevelopmentPlanService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a development plan', async () => {
      const dto: DevelopmentPlanDto = {
        userId: 1,
        description: 'Description',
        startDate: new Date(),
        endDate: new Date(),
        progress: 0,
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
    it('should return all development plans', async () => {
      const user: User = { id: 1, organizationId: 1 } as User;
      const expectedResult = { data: [], total: 0 };

      mockService.findAll.mockResolvedValue(expectedResult);
      const pagination = new Pagination(0, 10);
      const result = await controller.findAll(pagination, user);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('findOne', () => {
    it('should return a development plan', async () => {
      const expectedResult = { id: 1, description: 'Description' };

      mockService.findOne.mockResolvedValue(expectedResult);

      const result = await controller.findOne(1);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('update', () => {
    it('should update a development plan', async () => {
      const dto: DevelopmentPlanDto = {
        userId: 1,
        description: 'Updated Description',
        startDate: new Date(),
        endDate: new Date(),
        progress: 0,
      };
      const expectedResult = { id: 1, ...dto };

      mockService.update.mockResolvedValue(expectedResult);
      mockService.findOne.mockResolvedValue(expectedResult);

      const result = await controller.update(1, dto);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('delete', () => {
    it('should delete a development plan', async () => {
      mockService.delete.mockResolvedValue(undefined);

      await controller.delete(1);
      expect(service.delete).toHaveBeenCalledWith({ id: 1 });
    });
  });

  describe('approveDevelopmentPlan', () => {
    it('should approve a development plan', async () => {
      const expectedResult = {
        id: 1,
        description: 'Description',
        status: 'Approved',
      };
      const dto: DevelopmentPlanDto = {
        userId: 1,
        description: 'Updated Description',
        startDate: new Date(),
        endDate: new Date(),
        progress: 0,
      };

      mockService.approveDevelopmentPlan.mockResolvedValue(expectedResult);
      mockService.findOne.mockResolvedValue(dto);

      const result = await controller.approveDevelopmentPlan(1);
      expect(result).toEqual(dto);
    });
  });
});
