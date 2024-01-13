import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import {
  mockCreateServiceDepartments,
  mockFindAllServiceDepartments,
  mockFindOneServiceDepartments,
} from '../mocks/departments.service.mock';
import { DepartmentsController } from './departments.controller';
import { DepartmentsService } from '../services/departments.service';
import { DepartmentDto } from '../dto/department.dto';
import { mockCurrentUser } from '@modules/users/mocks/users.service.mock';
import { User } from '@modules/users/entities/user.entity';
import { Pagination } from '@common/helpers/pagination';

describe('DepartmentsController', () => {
  let controller: DepartmentsController;
  let service: DepartmentsService;
  const currentUser: User = mockCurrentUser();

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DepartmentsController],
      providers: [
        {
          provide: DepartmentsService,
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

    controller = module.get<DepartmentsController>(DepartmentsController);
    service = module.get<DepartmentsService>(DepartmentsService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create a department', async () => {
    const departmentDto: DepartmentDto = {
      name: 'Department 1',
      level: '1.0.0.0',
    };
    const departmentResponseDto = mockCreateServiceDepartments();
    const departmentResponseFindOne = mockFindOneServiceDepartments();
    jest.spyOn(service, 'create').mockResolvedValue(departmentResponseDto);
    jest.spyOn(service, 'findOne').mockResolvedValue(departmentResponseFindOne);

    expect(await controller.create(departmentDto, currentUser)).toEqual(
      departmentResponseFindOne,
    );
    expect(service.create).toHaveBeenCalledTimes(1);
  });

  it('should find all deparments', async () => {
    const deparments = mockFindAllServiceDepartments();
    jest.spyOn(service, 'findAll').mockResolvedValue(deparments);

    const pagination = new Pagination(0, 10);
    expect(await controller.findAll(pagination, currentUser)).toEqual(
      deparments,
    );
    expect(service.findAll).toHaveBeenCalled();
  });

  it('should find one department', async () => {
    const department = mockFindOneServiceDepartments();
    const id = 1;
    jest.spyOn(service, 'findOne').mockResolvedValue(department);

    expect(await controller.findOne(id, currentUser)).toEqual(department);
    expect(service.findOne).toHaveBeenCalledTimes(1);
  });

  it('should throw an error when a department is not found', async () => {
    const id = 1;
    jest.spyOn(service, 'findOne').mockImplementation(() => {
      throw new NotFoundException();
    });

    try {
      await controller.findOne(id, currentUser);
    } catch (e) {
      expect(e).toBeInstanceOf(NotFoundException);
    }
    expect(service.findOne).toHaveBeenCalledTimes(1);
  });

  it('should update a department', async () => {
    const departmentDto: DepartmentDto = {
      name: 'Department 1',
      level: '1.0.0.0',
    };
    const departmentResponseDto = mockCreateServiceDepartments();
    const departmentResponseFindOne = mockFindOneServiceDepartments();
    const id = 1;
    jest.spyOn(service, 'update').mockResolvedValue(departmentResponseDto);
    jest.spyOn(service, 'findOne').mockResolvedValue(departmentResponseFindOne);

    expect(await controller.update(id, departmentDto, currentUser)).toEqual(
      departmentResponseFindOne,
    );
    expect(service.update).toHaveBeenCalledTimes(1);
  });

  it('should delete a department', async () => {
    const id = 1;
    jest.spyOn(service, 'delete').mockResolvedValue();

    await controller.delete(id, currentUser);
    expect(service.delete).toHaveBeenCalledTimes(1);
  });
});
