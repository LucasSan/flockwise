import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { FeatureDto } from '../dto/feature.dto';
import { Feature, Prisma } from '@prisma/client';

@Injectable()
export class FeaturesRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: FeatureDto): Promise<Feature> {
    return this.prisma.feature.create({
      data,
    });
  }

  async findAll(where: Prisma.FeatureWhereInput): Promise<Array<Feature>> {
    return this.prisma.feature.findMany({
      where,
    });
  }

  async findOne(where: Prisma.FeatureWhereUniqueInput): Promise<Feature> {
    return this.prisma.feature.findUnique({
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
