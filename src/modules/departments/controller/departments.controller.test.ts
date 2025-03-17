import { Test, TestingModule } from '@nestjs/testing';
import { DepartmentsController } from './departments.controller';
import { DepartmentsService } from '../services/departments.service';
import { DepartmentDto } from '../dto/department.dto';
import { DepartmentResponseDto } from '../dto/departmentResponse.dto';
import { User } from '@modules/users/entities/user.entity';
import { Pagination } from '@common/helpers/pagination';
import { Prisma } from '@prisma/client';

describe('DepartmentsController', () => {
  let controller: DepartmentsController;
  let service: DepartmentsService;

  const mockService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DepartmentsController],
      providers: [{ provide: DepartmentsService, useValue: mockService }],
    }).compile();

    controller = module.get<DepartmentsController>(DepartmentsController);
    service = module.get<DepartmentsService>(DepartmentsService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a department', async () => {
      const dto: DepartmentDto = { name: 'HR', level: '1' };
      const user: User = { id: 1, organizationId: 1 } as User;
      const expectedResult: DepartmentResponseDto = {
        id: 1,
        name: 'HR',
        level: '1',
      };

      mockService.create.mockResolvedValue(expectedResult);
      mockService.findOne.mockResolvedValue(expectedResult);
      const result = await controller.create(dto, user);
      expect(result).toEqual(expectedResult);
      expect(service.create).toHaveBeenCalledWith(dto, user);
    });
  });

  describe('findAll', () => {
    it('should return all departments', async () => {
      const user: User = { id: 1, organizationId: 1 } as User;
      const expectedResult = { data: [], total: 0 };

      mockService.findAll.mockResolvedValue(expectedResult);
      const pagination = new Pagination(0, 10);

      const result = await controller.findAll(pagination, user);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('findOne', () => {
    it('should return a single department', async () => {
      const expectedResult: DepartmentResponseDto = {
        id: 1,
        name: 'HR',
        level: '1',
      };

      mockService.findOne.mockResolvedValue(expectedResult);

      const result = await controller.findOne(1, { id: 1 } as User);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('update', () => {
    it('should update a department', async () => {
      const dto: DepartmentDto = { name: 'Finance', level: '2' };
      const user: User = { id: 1, organizationId: 1 } as User;
      const expectedResult: DepartmentResponseDto = {
        id: 1,
        name: 'Finance',
        level: '2',
      };

      mockService.findOne.mockResolvedValue(expectedResult);
      const result = await controller.update(1, dto, user);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('delete', () => {
    it('should delete a department', async () => {
      mockService.delete.mockResolvedValue(undefined);
      const where: Prisma.DepartmentWhereUniqueInput = { id: 1 };
      const user: User = { id: 1, organizationId: 1 } as User;
      await controller.delete(1, user);
      expect(service.delete).toHaveBeenCalledWith(where, user);
    });
  });
});
