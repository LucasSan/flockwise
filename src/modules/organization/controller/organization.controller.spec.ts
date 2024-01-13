import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { OrganizationController } from './organization.controller';
import { OrganizationService } from '../services/organization.service';
import { OrganizationDto } from '../dto/organization.dto';
import {
  mockFindAllOrganizations,
  mockFindOneOrganization,
} from '../mocks/organization.repository.mock';
import { Pagination } from '@common/helpers/pagination';

describe('OrganizationController', () => {
  let controller: OrganizationController;
  let service: OrganizationService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [OrganizationController],
      providers: [
        {
          provide: OrganizationService,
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

    controller = module.get<OrganizationController>(OrganizationController);
    service = module.get<OrganizationService>(OrganizationService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create a organization', async () => {
    const organizationDto: OrganizationDto = {
      name: 'Organization 1',
    };
    const organizationResponseDto = mockFindOneOrganization();
    jest.spyOn(service, 'create').mockResolvedValue(organizationResponseDto);
    jest.spyOn(service, 'findOne').mockResolvedValue(organizationResponseDto);

    expect(await controller.create(organizationDto)).toEqual(
      organizationResponseDto,
    );
    expect(service.create).toHaveBeenCalledTimes(1);
  });

  it('should find all organizations', async () => {
    const organizations = mockFindAllOrganizations();
    jest
      .spyOn(service, 'findAll')
      .mockResolvedValue({ data: organizations, total: 1 });
    const pagination = new Pagination(0, 10);
    expect(await controller.findAll(pagination)).toEqual({
      data: organizations,
      total: 1,
    });
    expect(service.findAll).toHaveBeenCalled();
  });

  it('should find one organization', async () => {
    const organization = mockFindOneOrganization();
    const id = 1;
    jest.spyOn(service, 'findOne').mockResolvedValue(organization);

    expect(await controller.findOne(id)).toEqual(organization);
    expect(service.findOne).toHaveBeenCalledTimes(1);
  });

  it('should throw an error when a organization is not found', async () => {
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

  it('should update a organization', async () => {
    const organizationDto: OrganizationDto = {
      name: 'Organization 1',
    };
    const organizationResponseDto = mockFindOneOrganization();
    const id = 1;
    jest.spyOn(service, 'update').mockResolvedValue(organizationResponseDto);
    jest.spyOn(service, 'findOne').mockResolvedValue(organizationResponseDto);

    expect(await controller.update(id, organizationDto)).toEqual(
      organizationResponseDto,
    );
    expect(service.update).toHaveBeenCalledTimes(1);
  });

  it('should delete a organization', async () => {
    const id = 1;
    jest.spyOn(service, 'delete').mockResolvedValue();

    await controller.delete(id);
    expect(service.delete).toHaveBeenCalledTimes(1);
  });
});
