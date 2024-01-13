import { Test, TestingModule } from '@nestjs/testing';
import { Prisma } from '@prisma/client';
import { FeaturesService } from './features.service';
import { FeaturesRepository } from '../repository/features.repository';
import { FeatureDto } from '../dto/feature.dto';
import {
  mockFindAllFeatures,
  mockFindOneFeature,
} from '../mocks/features.repository.mock';

describe('FeaturesService', () => {
  let service: FeaturesService;
  let repo: FeaturesRepository;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FeaturesService,
        {
          provide: FeaturesRepository,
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

    service = module.get<FeaturesService>(FeaturesService);
    repo = module.get<FeaturesRepository>(FeaturesRepository);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a features', async () => {
    const featureDto: FeatureDto = {
      name: 'Feature 1',
      organizationId: 1,
      isActive: true,
    };
    const feature = mockFindOneFeature();
    jest.spyOn(repo, 'create').mockResolvedValue(feature);

    expect(await service.create(featureDto)).toEqual(feature);
    expect(repo.create).toHaveBeenCalledTimes(1);
  });

  it('should find all features', async () => {
    const features = mockFindAllFeatures();
    jest.spyOn(repo, 'findAll').mockResolvedValue({ data: features, total: 1 });

    expect(await service.findAll({})).toEqual({ data: features, total: 1 });
    expect(repo.findAll).toHaveBeenCalledTimes(1);
  });

  it('should find one feature', async () => {
    const feature = mockFindOneFeature();
    const where: Prisma.FeatureWhereUniqueInput = { id: 1 };
    jest.spyOn(repo, 'findOne').mockResolvedValue(feature);

    expect(await service.findOne(where)).toEqual(feature);
    expect(repo.findOne).toHaveBeenCalledTimes(1);
  });

  it('should update a feature', async () => {
    const featureDto: FeatureDto = {
      name: 'Feature 1',
      organizationId: 1,
      isActive: true,
    };
    const feature = mockFindOneFeature();
    const where: Prisma.FeatureWhereUniqueInput = { id: 1 };
    jest.spyOn(repo, 'update').mockResolvedValue(feature);

    expect(await service.update(where, featureDto)).toEqual(feature);
    expect(repo.update).toHaveBeenCalledTimes(1);
  });

  it('should delete a feature', async () => {
    const where: Prisma.FeatureWhereUniqueInput = {
      id: 1,
    };
    jest.spyOn(repo, 'delete').mockResolvedValue();

    await service.delete(where);
    expect(repo.delete).toHaveBeenCalledTimes(1);
  });
});
