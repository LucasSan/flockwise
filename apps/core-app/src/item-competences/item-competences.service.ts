import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateItemCompetenceDto } from './dto/create-item-competence.dto';
import { UpdateItemCompetenceDto } from './dto/update-item-competence.dto';
import { ItemCompetences } from '@prisma/client';

@Injectable()
export class ItemCompetencesService {
  constructor(private readonly prisma: PrismaService) {}
  async create(
    createItemCompetenceDto: CreateItemCompetenceDto,
  ): Promise<ItemCompetences> {
    const itemCompetence = await this.prisma.itemCompetences.create({
      data: createItemCompetenceDto,
    });
    return itemCompetence;
  }

  async findAll(): Promise<Array<ItemCompetences>> {
    const itemCompetences = await this.prisma.itemCompetences.findMany();
    return itemCompetences;
  }

  async findOne(id: number): Promise<ItemCompetences> {
    const itemCompetence = await this.prisma.itemCompetences.findFirst({
      where: { id },
    });
    return itemCompetence;
  }

  async update(
    id: number,
    updateItemCompetenceDto: UpdateItemCompetenceDto,
  ): Promise<ItemCompetences> {
    const itemCompetence = await this.prisma.itemCompetences.update({
      where: { id },
      data: updateItemCompetenceDto,
    });
    return itemCompetence;
  }

  async remove(id: number): Promise<ItemCompetences> {
    const itemCompetence = await this.prisma.itemCompetences.delete({
      where: { id },
    });
    return itemCompetence;
  }

  async findItemCompetencesByCompetenceId(
    id: number,
  ): Promise<Array<ItemCompetences>> {
    const itemCompetences = await this.prisma.itemCompetences.findMany({
      where: {
        competenceId: id,
      },
    });
    return itemCompetences;
  }
}
