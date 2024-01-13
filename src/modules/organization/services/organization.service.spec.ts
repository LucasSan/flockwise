import { Test, TestingModule } from '@nestjs/testing';
import { Prisma } from '@prisma/client';
import { OrganizationService } from './organization.service';
import { OrganizationRepository } from '../repository/organization.repository';
import { OrganizationDto } from '../dto/organization.dto';
import {
  mockFindAllOrganizations,
  mockFindOneOrganization,
} from '../mocks/organization.repository.mock';

describe('OrganizationService', () => {
  let service: OrganizationService;
  let repo: OrganizationRepository;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        OrganizationService,
        {
          provide: OrganizationRepository,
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

    service = module.get<OrganizationService>(OrganizationService);
    repo = module.get<OrganizationRepository>(OrganizationRepository);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a organizations', async () => {
    const organizationDto: OrganizationDto = {
      name: 'Item 1',
    };
    const organization = mockFindOneOrganization();
    jest.spyOn(repo, 'create').mockResolvedValue(organization);

    expect(await service.create(organizationDto)).toEqual(organization);
    expect(repo.create).toHaveBeenCalledTimes(1);
  });

  it('should find all organizations', async () => {
    const organizations = mockFindAllOrganizations();
    jest
      .spyOn(repo, 'findAll')
      .mockResolvedValue({ data: organizations, total: 1 });

    expect(await service.findAll({})).toEqual({
      data: organizations,
      total: 1,
    });
    expect(repo.findAll).toHaveBeenCalledTimes(1);
  });

  it('should find one organization', async () => {
    const organization = mockFindOneOrganization();
    const where: Prisma.OrganizationWhereUniqueInput = { id: 1 };
    jest.spyOn(repo, 'findOne').mockResolvedValue(organization);

    expect(await service.findOne(where)).toEqual(organization);
    expect(repo.findOne).toHaveBeenCalledTimes(1);
  });

  it('should update a organization', async () => {
    const organizationDto: OrganizationDto = {
      name: 'Organization 1',
    };
    const organization = mockFindOneOrganization();
    const where: Prisma.OrganizationWhereUniqueInput = { id: 1 };
    jest.spyOn(repo, 'update').mockResolvedValue(organization);

    expect(await service.update(where, organizationDto)).toEqual(organization);
    expect(repo.update).toHaveBeenCalledTimes(1);
  });

  it('should delete a organization', async () => {
    const where: Prisma.OrganizationWhereUniqueInput = {
      id: 1,
    };
    jest.spyOn(repo, 'delete').mockResolvedValue();

    await service.delete(where);
    expect(repo.delete).toHaveBeenCalledTimes(1);
  });
});
