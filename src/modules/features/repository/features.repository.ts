import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { FeatureDto } from '../dto/feature.dto';
import { Feature, Prisma } from '@prisma/client';
import { FeatureResponseDto } from '../dto/featureResponse.dto';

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
  ): Promise<Array<FeatureResponseDto>> {
    return this.prisma.feature.findMany({
      select: {
        id: true,
        name: true,
        isActive: true,
      },
      where,
    });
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
