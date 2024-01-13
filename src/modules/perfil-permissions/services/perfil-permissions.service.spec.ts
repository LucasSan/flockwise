import { Test, TestingModule } from '@nestjs/testing';
import { Prisma } from '@prisma/client';
import { PerfilPermissionsService } from './perfil-permissions.service';
import { PerfilPermissionsRepository } from '../repository/perfil-permissions.repository';
import { CreatePerfilPermissionDto } from '../dto/create-perfil-permission.dto';
import {
  mockFindAllPerfilPermissions,
  mockFindOnePerfilPermission,
} from '../mocks/perfil-permissions.service.mock';
import { Pagination } from '@common/helpers/pagination';

describe('PerfilPermissionsService', () => {
  let service: PerfilPermissionsService;
  let repo: PerfilPermissionsRepository;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PerfilPermissionsService,
        {
          provide: PerfilPermissionsRepository,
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

    service = module.get<PerfilPermissionsService>(PerfilPermissionsService);
    repo = module.get<PerfilPermissionsRepository>(PerfilPermissionsRepository);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a perfil permission', async () => {
    const perfilPermissionDto: CreatePerfilPermissionDto = {
      perfilId: 1,
      permissionFeatureId: 1,
    };
    const perfilPermission = mockFindOnePerfilPermission();
    jest.spyOn(repo, 'create').mockResolvedValue(perfilPermission);
    jest.spyOn(repo, 'findOne').mockResolvedValue(perfilPermission);
    expect(await service.create(perfilPermissionDto)).toEqual({
      id: 1,
      name: undefined,
      permission: ['test'],
    });
    expect(repo.create).toHaveBeenCalledTimes(1);
  });

  it('should find all perfil permissions', async () => {
    const perfilPermissions = mockFindAllPerfilPermissions();
    jest.spyOn(repo, 'findAll').mockResolvedValue(perfilPermissions);

    expect(
      await service.findAll({}, { pagination: new Pagination(0, 10) }),
    ).toEqual([
      {
        id: 1,
        name: undefined,
        permission: ['test'],
      },
    ]);
    expect(repo.findAll).toHaveBeenCalledTimes(1);
  });

  it('should find one perfil permission', async () => {
    const perfilPermission = mockFindOnePerfilPermission();
    const where: Prisma.PerfilPermissionsWhereUniqueInput = { id: 1 };
    jest.spyOn(repo, 'findOne').mockResolvedValue(perfilPermission);
    expect(await service.findOne(where)).toEqual({
      id: 1,
      name: undefined,
      permission: ['test'],
    });
    expect(repo.findOne).toHaveBeenCalledTimes(1);
  });

  it('should delete a perfil permission', async () => {
    const where: Prisma.PerfilPermissionsWhereUniqueInput = {
      id: 1,
    };
    jest.spyOn(repo, 'delete').mockResolvedValue();

    await service.delete(where);
    expect(repo.delete).toHaveBeenCalledTimes(1);
  });
});
