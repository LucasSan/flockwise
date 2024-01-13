import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '@database/prisma.service';
import { Prisma } from '@prisma/client';
import { OrganizationRepository } from './organization.repository';
import { OrganizationDto } from '../dto/organization.dto';
import {
  mockFindAllOrganizations,
  mockFindOneOrganization,
} from '../mocks/organization.repository.mock';

describe('OrganizationRepository', () => {
  let repository: OrganizationRepository;
  let prisma: PrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        OrganizationRepository,
        {
          provide: PrismaService,
          useValue: {
            organization: {
              create: jest.fn(),
              findMany: jest.fn(),
              findUnique: jest.fn(),
              update: jest.fn(),
              delete: jest.fn(),
              count: jest.fn(() => 1),
            },
          },
        },
      ],
    }).compile();

    repository = module.get<OrganizationRepository>(OrganizationRepository);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(repository).toBeDefined();
  });

  it('should create a organizations', async () => {
    const organizationDto: OrganizationDto = {
      name: 'Organization 1',
    };
    const organization = mockFindOneOrganization();
    jest.spyOn(prisma.organization, 'create').mockResolvedValue(organization);

    expect(await repository.create(organizationDto)).toEqual(organization);
    expect(prisma.organization.create).toHaveBeenCalledWith({
      data: organizationDto,
    });
  });

  it('should find all organizations', async () => {
    const organization = mockFindAllOrganizations();
    const where: Prisma.OrganizationWhereInput = { id: 1 };
    jest.spyOn(prisma.organization, 'findMany').mockResolvedValue(organization);

    expect(await repository.findAll(where)).toEqual({
      data: organization,
      total: 1,
    });
    expect(prisma.organization.findMany).toHaveBeenCalledTimes(1);
  });

  it('should find one organizations', async () => {
    const organization = mockFindOneOrganization();
    const where: Prisma.OrganizationWhereUniqueInput = { id: 1 };
    jest
      .spyOn(prisma.organization, 'findUnique')
      .mockResolvedValue(organization);

    expect(await repository.findOne(where)).toEqual(organization);
    expect(prisma.organization.findUnique).toHaveBeenCalledTimes(1);
  });

  it('should update a organization', async () => {
    const organizationDto: OrganizationDto = {
      name: 'Organization 1',
    };
    const organization = mockFindOneOrganization();
    const where: Prisma.OrganizationWhereUniqueInput = { id: 1 };
    jest.spyOn(prisma.organization, 'update').mockResolvedValue(organization);

    expect(await repository.update(where, organizationDto)).toEqual(
      organization,
    );
    expect(prisma.organization.update).toHaveBeenCalledWith({
      where,
      data: organizationDto,
    });
  });

  it('should delete a organization', async () => {
    const where: Prisma.OrganizationWhereUniqueInput = { id: 1 };
    jest
      .spyOn(prisma.organization, 'delete')
      .mockResolvedValue(mockFindOneOrganization());

    await repository.delete(where);
    expect(prisma.organization.delete).toHaveBeenCalledWith({ where });
  });
});
