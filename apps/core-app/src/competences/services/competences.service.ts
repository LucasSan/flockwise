import { Injectable } from '@nestjs/common';
import { CompetenceDto } from '../dto/competence.dto';
import { Competences, Prisma } from '@prisma/client';
import { CompetencesRepository } from '../repository/competences.repository';
import { ICompetenceResponse } from '../interfaces/competence.interface';

@Injectable()
export class CompetencesService {
  constructor(private readonly competencesRepository: CompetencesRepository) {}

  async create(data: CompetenceDto): Promise<Competences> {
    return this.competencesRepository.create(data);
  }

  async findAll(
    where: Prisma.CompetencesWhereInput,
  ): Promise<Array<ICompetenceResponse>> {
    const competences = await this.competencesRepository.findAll(where);
    return competences.map(this.formatCompetence);
  }

  async findOne(
    where: Prisma.CompetencesWhereUniqueInput,
  ): Promise<ICompetenceResponse> {
    const competence = await this.competencesRepository.findOne(where);
    return this.formatCompetence(competence);
  }

  async update(
    where: Prisma.CompetencesWhereUniqueInput,
    data: CompetenceDto,
  ): Promise<Competences> {
    return this.competencesRepository.update(where, data);
  }

  async delete(where: Prisma.CompetencesWhereUniqueInput): Promise<void> {
    await this.competencesRepository.delete(where);
  }

  formatCompetence(competence): ICompetenceResponse {
    return {
      id: competence.id,
      name: competence.name,
      role: {
        id: competence?.roles?.id,
        name: competence?.roles?.name,
      },
      itemCompetences: competence?.itemCompetences || [],
    };
  }
}
