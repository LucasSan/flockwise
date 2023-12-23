import { Injectable } from '@nestjs/common';
import { CompetenceDto } from '../dto/competence.dto';
import { PrismaService } from '@database/prisma.service';
import { Competences, Prisma } from '@prisma/client';
import { CompetenceResponseDto } from '../dto/competenceReponse.dto';

@Injectable()
export class CompetencesRepository {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: CompetenceDto): Promise<Competences> {
    return this.prisma.competences.create({
      data,
    });
  }

  async findAll(
    where: Prisma.CompetencesWhereInput,
  ): Promise<Array<CompetenceResponseDto>> {
    return this.prisma.competences.findMany({
      where,
      select: {
        id: true,
        name: true,
        roles: {
          select: {
            id: true,
            name: true,
          },
        },
        itemCompetences: {
          select: {
            id: true,
            name: true,
            autoWeight: true,
            leaderWeight: true,
            pairsWeight: true,
          },
        },
      },
    });
  }

  async findOne(
    where: Prisma.CompetencesWhereUniqueInput,
  ): Promise<CompetenceResponseDto | null> {
    return this.prisma.competences.findUnique({
      where,
      select: {
        id: true,
        name: true,
        roles: {
          select: {
            id: true,
            name: true,
          },
        },
        itemCompetences: {
          select: {
            id: true,
            name: true,
            autoWeight: true,
            leaderWeight: true,
            pairsWeight: true,
          },
        },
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
