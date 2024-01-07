import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { FeatureDto } from '../dto/feature.dto';
import { Feature, Prisma } from '@prisma/client';
import { FeatureResponseDto } from '../dto/featureResponse.dto';
import {
  PaginatedServiceResponse,
  QueryParams,
} from '@common/interfaces/reusable';

@Injectable()
export class FeaturesRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: FeatureDto): Promise<Feature> {
    return this.prisma.feature.create({
      data,
    });
  }

  async findAll(
    where: Prisma.FeatureWhereInput,
    queryParams?: QueryParams,
  ): Promise<PaginatedServiceResponse<FeatureResponseDto>> {
    const { orderBy, pagination } = queryParams ?? {};

    const countTotal = await this.prisma.feature.count({
      where,
    });
    const data = await this.prisma.feature.findMany({
      take: pagination?.limit ? +pagination.limit : undefined,
      skip: pagination?.offset ? +pagination.offset : undefined,
      orderBy,
      select: {
        id: true,
        name: true,
        isActive: true,
      },
      where,
    });

    return {
      data: data || [],
      total: countTotal,
    };
  }

  async findOne(
    where: Prisma.FeatureWhereUniqueInput,
  ): Promise<FeatureResponseDto | null> {
    return this.prisma.feature.findUnique({
      select: {
        id: true,
        name: true,
        isActive: true,
      },
      where,
    });
  }

  async update(
    where: Prisma.FeatureWhereUniqueInput,
    data: FeatureDto,
  ): Promise<Feature> {
    return this.prisma.feature.update({
      where,
      data,
    });
  }

  async delete(where: Prisma.FeatureWhereUniqueInput): Promise<void> {
    await this.prisma.feature.delete({
      where,
    });
  }
}
