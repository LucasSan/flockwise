import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '@database/prisma.service';
import { Prisma } from '@prisma/client';
import { FeaturesRepository } from './features.repository';
import { FeatureDto } from '../dto/feature.dto';
import {
  mockFindAllFeatures,
  mockFindOneFeature,
} from '../mocks/features.repository.mock';

describe('FeaturesRepository', () => {
  let repository: FeaturesRepository;
  let prisma: PrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FeaturesRepository,
        {
          provide: PrismaService,
          useValue: {
            feature: {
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

    repository = module.get<FeaturesRepository>(FeaturesRepository);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(repository).toBeDefined();
  });

  it('should create a features', async () => {
    const featuresDto: FeatureDto = {
      name: 'Feature 1',
      organizationId: 1,
      isActive: true,
    };
    const feature = mockFindOneFeature();
    jest.spyOn(prisma.feature, 'create').mockResolvedValue(feature);

    expect(await repository.create(featuresDto)).toEqual(feature);
    expect(prisma.feature.create).toHaveBeenCalledWith({
      data: featuresDto,
    });
  });

  it('should find all features', async () => {
    const features = mockFindAllFeatures();
    const where: Prisma.FeatureWhereInput = { id: 1 };
    jest.spyOn(prisma.feature, 'findMany').mockResolvedValue(features);

    expect(await repository.findAll(where)).toEqual({
      data: features,
      total: 1,
    });
    expect(prisma.feature.findMany).toHaveBeenCalledTimes(1);
  });

  it('should find one features', async () => {
    const feature = mockFindOneFeature();
    const where: Prisma.FeatureWhereUniqueInput = { id: 1 };
    jest.spyOn(prisma.feature, 'findUnique').mockResolvedValue(feature);

    expect(await repository.findOne(where)).toEqual(feature);
    expect(prisma.feature.findUnique).toHaveBeenCalledTimes(1);
  });

  it('should update a feature', async () => {
    const featureDto: FeatureDto = {
      name: 'Feature 1',
      organizationId: 1,
      isActive: true,
    };
    const feature = mockFindOneFeature();
    const where: Prisma.FeatureWhereUniqueInput = { id: 1 };
    jest.spyOn(prisma.feature, 'update').mockResolvedValue(feature);

    expect(await repository.update(where, featureDto)).toEqual(feature);
    expect(prisma.feature.update).toHaveBeenCalledWith({
      where,
      data: featureDto,
    });
  });

  it('should delete a feature', async () => {
    const where: Prisma.FeatureWhereUniqueInput = { id: 1 };
    jest
      .spyOn(prisma.feature, 'delete')
      .mockResolvedValue(mockFindOneFeature());

    await repository.delete(where);
    expect(prisma.feature.delete).toHaveBeenCalledWith({ where });
  });
});
