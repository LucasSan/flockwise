import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { PerfilPermissionsController } from './perfil-permissions.controller';
import { PerfilPermissionsService } from '../services/perfil-permissions.service';
import { CreatePerfilPermissionDto } from '../dto/create-perfil-permission.dto';
import { Pagination, PaginationResponse } from '@common/helpers/pagination';

describe('PerfilPermissionsController', () => {
  let controller: PerfilPermissionsController;
  let service: PerfilPermissionsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PerfilPermissionsController],
      providers: [
        {
          provide: PerfilPermissionsService,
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

    controller = module.get<PerfilPermissionsController>(
      PerfilPermissionsController,
    );
    service = module.get<PerfilPermissionsService>(PerfilPermissionsService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create a perfil permission', async () => {
    const perfilPermissionDto: CreatePerfilPermissionDto = {
      perfilId: 1,
      permissionFeatureId: 1,
    };
    jest.spyOn(service, 'create').mockResolvedValue({
      id: 1,
      name: undefined,
      permission: ['test'],
    });
    jest.spyOn(service, 'findOne').mockResolvedValue({
      id: 1,
      name: undefined,
      permission: ['test'],
    });

    expect(await controller.create(perfilPermissionDto)).toEqual({
      id: 1,
      name: undefined,
      permission: ['test'],
    });
    expect(service.create).toHaveBeenCalledTimes(1);
  });

  it('should find all perfil permissions', async () => {
    jest.spyOn(service, 'findAll').mockResolvedValue([
      {
        id: 1,
        name: undefined,
        permission: ['test'],
      },
    ]);

    const pagination = new Pagination(0, 10);
    pagination.formatResponse = jest.fn<PaginationResponse<any>, any[]>(() => {
      return {
        data: [
          {
            id: 1,
            name: undefined,
            permission: ['test'],
          },
        ],
        total: 1,
      };
    });
    expect(await controller.findAll(pagination, 1)).toEqual({
      data: [
        {
          id: 1,
          name: undefined,
          permission: ['test'],
        },
      ],
      total: 1,
    });
    expect(service.findAll).toHaveBeenCalled();
  });

  it('should find one perfilPermission', async () => {
    const id = 1;
    jest.spyOn(service, 'findOne').mockResolvedValue({
      id: 1,
      name: undefined,
      permission: ['test'],
    });

    expect(await controller.findOne(id)).toEqual({
      id: 1,
      name: undefined,
      permission: ['test'],
    });
    expect(service.findOne).toHaveBeenCalledTimes(1);
  });

  it('should throw an error when a perfil permission is not found', async () => {
    const id = 1;
    jest.spyOn(service, 'findOne').mockImplementation(() => {
      throw new NotFoundException();
    });

    try {
      await controller.findOne(id);
    } catch (e) {
      expect(e).toBeInstanceOf(NotFoundException);
    }
    expect(service.findOne).toHaveBeenCalledTimes(1);
  });

  it('should delete a perfil permission', async () => {
    const id = 1;
    jest.spyOn(service, 'delete').mockResolvedValue();

    await controller.delete(id);
    expect(service.delete).toHaveBeenCalledTimes(1);
  });
});
