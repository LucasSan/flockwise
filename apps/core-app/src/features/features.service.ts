import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateFeatureDto } from './dto/create-feature.dto';
import { UpdateFeatureDto } from './dto/update-feature.dto';
import { Feature } from '@prisma/client';

@Injectable()
export class FeaturesService {
  constructor(private readonly prisma: PrismaService) {}
  async create(createFeatureDto: CreateFeatureDto): Promise<Feature> {
    const feature = await this.prisma.feature.create({
      data: createFeatureDto,
    });
    return feature;
  }

  async findAll(): Promise<Array<Feature>> {
    const features = await this.prisma.feature.findMany();
    return features;
  }

  async findOne(id: number): Promise<Feature> {
    const feature = await this.prisma.feature.findFirst({
      where: { id },
    });
    return feature;
  }

  async update(
    id: number,
    updateFeatureDto: UpdateFeatureDto,
  ): Promise<Feature> {
    const feature = await this.prisma.feature.update({
      where: { id },
      data: updateFeatureDto,
    });
    return feature;
  }

  async remove(id: number): Promise<Feature> {
    const feature = await this.prisma.feature.delete({
      where: { id },
    });
    return feature;
  }
}
