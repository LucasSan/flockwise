import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { FeaturesController } from './features.controller';
import { FeaturesService } from '../services/features.service';
import { FeatureDto } from '../dto/feature.dto';
import {
  mockFindAllFeatures,
  mockFindOneFeature,
} from '../mocks/features.repository.mock';
import { Pagination } from '@common/helpers/pagination';

describe('FeaturesController', () => {
  let controller: FeaturesController;
  let service: FeaturesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FeaturesController],
      providers: [
        {
          provide: FeaturesService,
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

    controller = module.get<FeaturesController>(FeaturesController);
    service = module.get<FeaturesService>(FeaturesService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create a feature', async () => {
    const featureDto: FeatureDto = {
      name: 'Feature 1',
      organizationId: 1,
      isActive: true,
    };
    const featureResponseDto = mockFindOneFeature();
    jest.spyOn(service, 'create').mockResolvedValue(featureResponseDto);
    jest.spyOn(service, 'findOne').mockResolvedValue(featureResponseDto);

    expect(await controller.create(featureDto)).toEqual(featureResponseDto);
    expect(service.create).toHaveBeenCalledTimes(1);
  });

  it('should find all features', async () => {
    const features = mockFindAllFeatures();
    jest
      .spyOn(service, 'findAll')
      .mockResolvedValue({ data: features, total: 1 });
    const pagination = new Pagination(0, 10);
    expect(await controller.findAll(pagination)).toEqual({
      data: features,
      total: 1,
    });
    expect(service.findAll).toHaveBeenCalled();
  });

  it('should find one feature', async () => {
    const feature = mockFindOneFeature();
    const id = 1;
    jest.spyOn(service, 'findOne').mockResolvedValue(feature);

    expect(await controller.findOne(id)).toEqual(feature);
    expect(service.findOne).toHaveBeenCalledTimes(1);
  });

  it('should throw an error when a feature is not found', async () => {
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

  it('should update a feature', async () => {
    const featureDto: FeatureDto = {
      name: 'Feature 1',
      organizationId: 1,
      isActive: true,
    };
    const featureResponseDto = mockFindOneFeature();
    const id = 1;
    jest.spyOn(service, 'update').mockResolvedValue(featureResponseDto);
    jest.spyOn(service, 'findOne').mockResolvedValue(featureResponseDto);

    expect(await controller.update(id, featureDto)).toEqual(featureResponseDto);
    expect(service.update).toHaveBeenCalledTimes(1);
  });

  it('should delete a feature', async () => {
    const id = 1;
    jest.spyOn(service, 'delete').mockResolvedValue();

    await controller.delete(id);
    expect(service.delete).toHaveBeenCalledTimes(1);
  });
});
