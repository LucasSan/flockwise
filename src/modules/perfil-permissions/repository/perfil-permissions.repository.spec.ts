import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '@database/prisma.service';
import { Prisma } from '@prisma/client';
import { PerfilPermissionsRepository } from './perfil-permissions.repository';
import { CreatePerfilPermissionDto } from '../dto/create-perfil-permission.dto';
import { mockFindOnePerfilPermission } from '../mocks/perfil-permissions.service.mock';
import { mockFindAllFeatures } from '@modules/features/mocks/features.repository.mock';

describe('PerfilPermissionsRepository', () => {
  let repository: PerfilPermissionsRepository;
  let prisma: PrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PerfilPermissionsRepository,
        {
          provide: PrismaService,
          useValue: {
            perfilPermissions: {
              create: jest.fn(),
              findMany: jest.fn(),
              findUnique: jest.fn(),
              update: jest.fn(),
              delete: jest.fn(),
              deleteMany: jest.fn(),
            },
            feature: {
              findMany: jest.fn(),
            },
          },
        },
      ],
    }).compile();

    repository = module.get<PerfilPermissionsRepository>(
      PerfilPermissionsRepository,
    );
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(repository).toBeDefined();
  });

  it('should create a perfil permissions', async () => {
    const perfilPermissionDto: CreatePerfilPermissionDto = {
      perfilId: 1,
      permissionFeatureId: 1,
    };
    const perfilPermission = mockFindOnePerfilPermission();
    jest
      .spyOn(prisma.perfilPermissions, 'create')
      .mockResolvedValue(perfilPermission);

    expect(await repository.create(perfilPermissionDto)).toEqual(
      perfilPermission,
    );
    expect(prisma.perfilPermissions.create).toHaveBeenCalledWith({
      data: perfilPermissionDto,
    });
  });

  it('should find all perfil permissions', async () => {
    const where: Prisma.PerfilPermissionsWhereInput = { id: 1 };
    const mockFeature = mockFindAllFeatures();
    jest.spyOn(prisma.feature, 'findMany').mockResolvedValue(mockFeature);

    expect(await repository.findAll(where)).toEqual(mockFeature);
    expect(prisma.feature.findMany).toHaveBeenCalledTimes(1);
  });

  it('should find one perfil permission', async () => {
    const perfilPermission = mockFindOnePerfilPermission();
    const where: Prisma.PerfilPermissionsWhereUniqueInput = { id: 1 };
    jest
      .spyOn(prisma.perfilPermissions, 'findUnique')
      .mockResolvedValue(perfilPermission);

    expect(await repository.findOne(where)).toEqual(perfilPermission);
    expect(prisma.perfilPermissions.findUnique).toHaveBeenCalledTimes(1);
  });

  it('should delete a perfil permission', async () => {
    const where: Prisma.PerfilPermissionsWhereUniqueInput = { id: 1 };
    jest
      .spyOn(prisma.perfilPermissions, 'delete')
      .mockResolvedValue(mockFindOnePerfilPermission());

    await repository.delete(where);
    expect(prisma.perfilPermissions.delete).toHaveBeenCalledWith({ where });
  });
});
