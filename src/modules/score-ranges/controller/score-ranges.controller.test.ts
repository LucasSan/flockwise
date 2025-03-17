import { Test, TestingModule } from '@nestjs/testing';
import { RolesCompetenceController } from './../../roles-competence/controller/roles-competence.controller';
import { RolesCompetenceService } from './../../roles-competence/services/roles-competence.service';
import { RolesCompetenceDto } from './../../roles-competence/dto/roles-competence.dto';
import { Pagination } from '@common/helpers/pagination';

describe('RolesCompetenceController', () => {
  let controller: RolesCompetenceController;
  let service: RolesCompetenceService;

  const mockService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RolesCompetenceController],
      providers: [{ provide: RolesCompetenceService, useValue: mockService }],
    }).compile();

    controller = module.get<RolesCompetenceController>(
      RolesCompetenceController,
    );
    service = module.get<RolesCompetenceService>(RolesCompetenceService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a role competence', async () => {
      const dto: RolesCompetenceDto = {
        competenceId: 1,
        itemCompetenceId: [1, 2],
        roleId: 1,
      };
      const expectedResult = { id: 1, ...dto };

      mockService.create.mockResolvedValue(expectedResult);
      mockService.findOne.mockResolvedValue(expectedResult);
      const result = await controller.create(dto);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('findAll', () => {
    it('should return all roles competences', async () => {
      const expectedResult = { data: [], total: 0 };
      mockService.findAll.mockResolvedValue(expectedResult);
      const pagination = new Pagination(0, 10);
      const result = await controller.findAll(pagination);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('findOne', () => {
    it('should return a role competence by id', async () => {
      const expectedResult = {
        id: 1,
        competenceId: 1,
        itemCompetenceId: [1, 2],
        roleId: 1,
      };
      mockService.findOne.mockResolvedValue(expectedResult);

      const result = await controller.findOne(1);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('update', () => {
    it('should update a role competence', async () => {
      const dto: RolesCompetenceDto = {
        competenceId: 2,
        itemCompetenceId: [2, 3],
        roleId: 2,
      };
      const expectedResult = { id: 1, ...dto };

      mockService.update.mockResolvedValue(expectedResult);
      mockService.findOne.mockResolvedValue(expectedResult);

      const result = await controller.update(1, dto);
      expect(result).toEqual(expectedResult);
    });
  });

  describe('delete', () => {
    it('should delete a role competence', async () => {
      mockService.delete.mockResolvedValue(undefined);

      await controller.delete(1);
      expect(service.delete).toHaveBeenCalledWith({ id: 1 });
    });
  });
});
