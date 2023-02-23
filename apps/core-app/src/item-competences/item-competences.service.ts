import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateItemCompetenceDto } from './dto/create-item-competence.dto';
import { UpdateItemCompetenceDto } from './dto/update-item-competence.dto';

@Injectable()
export class ItemCompetencesService {
  constructor(private readonly prisma: PrismaService) {}
  async create(createItemCompetenceDto: CreateItemCompetenceDto) {
    const itemCompetence = await this.prisma.itemCompetences.create({
      data: createItemCompetenceDto,
    });
    return itemCompetence;
  }

  async findAll() {
    const itemCompetences = await this.prisma.itemCompetences.findMany();
    return itemCompetences;
  }

  async findOne(id: number) {
    const itemCompetence = await this.prisma.itemCompetences.findFirst({
      where: { id },
    });
    return itemCompetence;
  }

  async update(id: number, updateItemCompetenceDto: UpdateItemCompetenceDto) {
    const itemCompetence = await this.prisma.itemCompetences.update({
      where: { id },
      data: updateItemCompetenceDto,
    });
    return itemCompetence;
  }

  async remove(id: number) {
    const itemCompetence = await this.prisma.itemCompetences.delete({
      where: { id },
    });
    return itemCompetence;
  }

  async findItemCompetencesByCompetenceId(id: number) {
    const itemCompetences = await this.prisma.itemCompetences.findMany({
      where: {
        competenceId: id,
      },
    });
    return itemCompetences;
  }
}
