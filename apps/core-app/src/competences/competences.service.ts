import { Injectable } from '@nestjs/common';
import { CreateCompetenceDto } from './dto/create-competence.dto';
import { UpdateCompetenceDto } from './dto/update-competence.dto';
import { PrismaService } from '../prisma.service';

@Injectable()
export class CompetencesService {
  constructor(private readonly prisma: PrismaService) {}
  async create(createCompetenceDto: CreateCompetenceDto) {
    const competence = await this.prisma.competences.create({
      data: createCompetenceDto,
    });
    return competence;
  }

  async findAll() {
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

  async findOne(id: number) {
    const competence = await this.prisma.competences.findFirst({
      where: { id },
    });
    return competence;
  }

  async update(id: number, updateCompetenceDto: UpdateCompetenceDto) {
    const competence = await this.prisma.competences.update({
      where: { id },
      data: updateCompetenceDto,
    });
    return competence;
  }

  async remove(id: number) {
    const competence = await this.prisma.competences.delete({ where: { id } });
    return competence;
  }

  async findCompetenceByRoleId(id: number) {
    const competences = await this.prisma.competences.findMany({
      where: {
        roleId: id,
      },
    });
    return competences;
  }

  async findItemCompetencesByCompetenceId(id: number) {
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
