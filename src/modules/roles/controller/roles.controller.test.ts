import { Test, TestingModule } from '@nestjs/testing';
import { RolesController } from './roles.controller';
import { RolesService } from '../services/roles.service';
import { RoleDto } from '../dto/role.dto';
import { RoleResponseDto } from '../dto/roleResponse.dto';
import { User } from '../../users/entities/user.entity';
import { Pagination } from '@common/helpers/pagination';

describe('RolesController', () => {
  let controller: RolesController;
  let service: RolesService;

  const mockService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    findCompetencesByRole: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RolesController],
      providers: [{ provide: RolesService, useValue: mockService }],
    }).compile();

    controller = module.get<RolesController>(RolesController);
    service = module.get<RolesService>(RolesService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a role', async () => {
      const dto: RoleDto = { name: 'Admin', departmentId: 1 };
      const expectedResult: RoleResponseDto = { id: 1, name: 'Admin' };

      mockService.create.mockResolvedValue(expectedResult);
      mockService.findOne.mockResolvedValue(expectedResult);
      const user: User = { id: 1, organizationId: 1 } as User;
      const result = await controller.create(dto, user);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('findAll', () => {
    it('should return all roles', async () => {
      const expectedResult = { data: [], total: 0 };

      mockService.findAll.mockResolvedValue(expectedResult);
      const pagination = new Pagination(0, 10);
      const result = await controller.findAll(pagination, {} as User);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('findOne', () => {
    it('should return a role by id', async () => {
      const expectedResult: RoleResponseDto = { id: 1, name: 'Admin' };

      mockService.findOne.mockResolvedValue(expectedResult);

      const result = await controller.findOne(1);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('update', () => {
    it('should update a role', async () => {
      const dto: RoleDto = { name: 'Updated Admin', departmentId: 1 };
      const expectedResult: RoleResponseDto = { id: 1, name: 'Updated Admin' };

      mockService.update.mockResolvedValue(expectedResult);
      mockService.findOne.mockResolvedValue(expectedResult);
      const result = await controller.update(1, dto);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('delete', () => {
    it('should delete a role', async () => {
      mockService.delete.mockResolvedValue(undefined);

      await controller.delete(1);
      expect(service.delete).toHaveBeenCalledWith({ id: 1 });
    });
  });

  describe('findCompetencesByRole', () => {
    it('should return competences associated with a role', async () => {
      const expectedResult = [{ competenceId: 1, name: 'Skill A' }];

      mockService.findCompetencesByRole.mockResolvedValue(expectedResult);

      const result = await controller.findCompetencesByRole(1);
      expect(result).toEqual(expectedResult);
    });
  });
});
