import { Injectable } from '@nestjs/common';
import { CreateCompetenceDto } from './dto/create-competence.dto';
import { UpdateCompetenceDto } from './dto/update-competence.dto';
import { PrismaService } from '../prisma.service';
import { Competences } from '@prisma/client';
import { ItemCompetence } from '../item-competences/entities/item-competence.entity';

@Injectable()
export class CompetencesService {
  constructor(private readonly prisma: PrismaService) {}
  async create(createCompetenceDto: CreateCompetenceDto): Promise<Competences> {
    const competence = await this.prisma.competences.create({
      data: createCompetenceDto,
    });
    return competence;
  }

  async findAll(): Promise<
    Array<{ id: number; name: string; roleId: number; roleName: string }>
  > {
    const competences = await this.prisma.competences.findMany({
      include: {
        Roles: true,
      },
    });
    return competences.map((competence) => {
      return {
        id: competence.id,
        name: competence.name,
        roleId: competence.Roles.id,
        roleName: competence.Roles.name,
      };
    });
  }

  async findOne(id: number): Promise<Competences> {
    const competence = await this.prisma.competences.findFirst({
      where: { id },
    });
    return competence;
  }

  async update(
    id: number,
    updateCompetenceDto: UpdateCompetenceDto,
  ): Promise<Competences> {
    const competence = await this.prisma.competences.update({
      where: { id },
      data: updateCompetenceDto,
    });
    return competence;
  }

  async remove(id: number): Promise<Competences> {
    const competence = await this.prisma.competences.delete({ where: { id } });
    return competence;
  }

  async findCompetenceByRoleId(id: number): Promise<Array<Competences>> {
    const competences = await this.prisma.competences.findMany({
      where: {
        roleId: id,
      },
    });
    return competences;
  }

  async findItemCompetencesByCompetenceId(
    id: number,
  ): Promise<Array<Competences & { itemCompetences: Array<ItemCompetence> }>> {
    const itemCompetences = await this.prisma.competences.findMany({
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
    return itemCompetences;
  }
}
