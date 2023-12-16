import { Injectable } from '@nestjs/common';
import { CompetenceDto } from '../dto/competence.dto';
import { Competences, Prisma } from '@prisma/client';
import { ItemCompetence } from '../../item-competences/entities/item-competence.entity';
import { CompetencesRepository } from '../repository/competences.repository';

@Injectable()
export class CompetencesService {
  constructor(private readonly competencesRepository: CompetencesRepository) {}

  async create(data: CompetenceDto): Promise<Competences> {
    return this.competencesRepository.create(data);
  }

  async findAll(): Promise<
    Array<{ id: number; name: string; roleId: number; roleName: string }>
  > {
    const competences = await this.competencesRepository.findAll();
    return competences.map((competence) => {
      return {
        id: competence.id,
        name: competence.name,
        roleId: 1,
        roleName: 'competence.Roles.name',
      };
    });
  }

  async findOne(
    where: Prisma.CompetencesWhereUniqueInput,
  ): Promise<Competences> {
    return this.competencesRepository.findOne(where);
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

  async findCompetenceByRoleId(
    where: Prisma.CompetencesWhereInput,
  ): Promise<Array<Competences>> {
    return this.competencesRepository.findCompetenceByRoleId(where);
  }

  async findItemCompetencesByCompetenceId(
    id: number,
  ): Promise<Array<Competences & { itemCompetences: Array<ItemCompetence> }>> {
    return this.competencesRepository.findItemCompetencesByCompetenceId(id);
  }

  // formatCompetence(competence: Competences): ICompetenceResponse {
  //   return {
  //     id: competence.id,
  //     name: competence.name,
  //     role: competence.
  //     roleId: competence.roles.id,
  //     roleName: competence.roles.name,
  //   };
  // }
}
