import { Injectable } from '@nestjs/common';
import { CompetenceDto } from '../dto/competence.dto';
import { PrismaService } from '@database/prisma.service';
import { Competences, Prisma } from '@prisma/client';

@Injectable()
export class CompetencesRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: CompetenceDto): Promise<Competences> {
    return this.prisma.competences.create({
      data,
    });
  }

  async findAll(where: Prisma.CompetencesWhereInput) {
    return this.prisma.competences.findMany({
      where,
      include: {
        roles: true,
        itemCompetences: true,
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
        itemCompetences: true,
      },
    });
  }

  async update(
    where: Prisma.CompetencesWhereUniqueInput,
    data: CompetenceDto,
  ): Promise<Competences> {
    return this.prisma.competences.update({
      where,
      data,
    });
  }

  async delete(where: Prisma.CompetencesWhereUniqueInput): Promise<void> {
    await this.prisma.competences.delete({ where });
  }
}
