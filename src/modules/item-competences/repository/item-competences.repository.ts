import { Injectable } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { ItemCompetenceDto } from '../dto/item-competence.dto';
import { ItemCompetences, Prisma } from '@prisma/client';

@Injectable()
export class ItemCompetencesRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: ItemCompetenceDto): Promise<ItemCompetences> {
    return this.prisma.itemCompetences.create({
      data,
    });
  }

  async findAll(
    where: Prisma.ItemCompetencesWhereInput,
  ): Promise<Array<ItemCompetences>> {
    return this.prisma.itemCompetences.findMany({
      where,
    });
  }

  async findOne(
    where: Prisma.ItemCompetencesWhereUniqueInput,
  ): Promise<ItemCompetences> {
    return this.prisma.itemCompetences.findUnique({
      where,
    });
  }

  async update(
    where: Prisma.ItemCompetencesWhereUniqueInput,
    data: ItemCompetenceDto,
  ): Promise<ItemCompetences> {
    return this.prisma.itemCompetences.update({
      where,
      data,
    });
  }

  async delete(where: Prisma.ItemCompetencesWhereUniqueInput): Promise<void> {
    await this.prisma.itemCompetences.delete({
      where,
    });
  }
}
