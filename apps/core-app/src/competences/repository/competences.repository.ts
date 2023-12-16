import { Injectable } from '@nestjs/common';
import { CompetenceDto } from '../dto/competence.dto';
import { PrismaService } from '../../prisma.service';
import { Competences, Prisma } from '@prisma/client';
import { ItemCompetence } from '../../item-competences/entities/item-competence.entity';

@Injectable()
export class CompetencesRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: CompetenceDto): Promise<Competences> {
    return this.prisma.competences.create({
      data,
    });
  }

  async findAll(): Promise<Array<Competences>> {
    return this.prisma.competences.findMany({
      include: {
        roles: true,
      },
    });
  }

  async findOne(
    where: Prisma.CompetencesWhereUniqueInput,
  ): Promise<Competences> {
    return this.prisma.competences.findUnique({
      where,
      include: {
        roles: true,
      },
    });
  }

  async update(
    where: Prisma.CompetencesWhereUniqueInput,
    data: CompetenceDto,
  ): Promise<Competences> {
    const competence = await this.prisma.competences.update({
      where,
      data,
    });
    return competence;
  }

  async delete(where: Prisma.CompetencesWhereUniqueInput): Promise<void> {
    await this.prisma.competences.delete({ where });
  }

  async findCompetenceByRoleId(
    where: Prisma.CompetencesWhereInput,
  ): Promise<Array<Competences>> {
    return this.prisma.competences.findMany({
      where,
    });
  }

  async findItemCompetencesByCompetenceId(
    id: number,
  ): Promise<Array<Competences & { itemCompetences: Array<ItemCompetence> }>> {
    return this.prisma.competences.findMany({
      where: {
        itemCompetences: {
          some: {
            competenceId: id,
          },
        },
      },
      include: {
        itemCompetences: {
          where: {
            competenceId: id,
          },
        },
      },
    });
  }
}
