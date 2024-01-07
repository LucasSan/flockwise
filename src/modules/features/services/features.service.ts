import { Injectable } from '@nestjs/common';
import { FeatureDto } from '../dto/feature.dto';
import { Feature, Prisma } from '@prisma/client';
import { FeaturesRepository } from '../repository/features.repository';
import { FeatureResponseDto } from '../dto/featureResponse.dto';
import {
  PaginatedServiceResponse,
  QueryParams,
} from '@common/interfaces/reusable';

@Injectable()
export class FeaturesService {
  constructor(private readonly featureRepository: FeaturesRepository) {}
  async create(data: FeatureDto): Promise<Feature> {
    return this.featureRepository.create(data);
  }

  async findAll(
    where: Prisma.FeatureWhereInput,
    queryParams?: QueryParams,
  ): Promise<PaginatedServiceResponse<FeatureResponseDto>> {
    return this.featureRepository.findAll(where, queryParams);
  }

  async findOne(
    where: Prisma.FeatureWhereUniqueInput,
  ): Promise<FeatureResponseDto | null> {
    return this.featureRepository.findOne(where);
  }

  async update(
    where: Prisma.FeatureWhereUniqueInput,
    data: FeatureDto,
  ): Promise<Feature> {
    return this.featureRepository.update(where, data);
  }

  async delete(where: Prisma.FeatureWhereUniqueInput): Promise<void> {
    await this.featureRepository.delete(where);
  }
}
