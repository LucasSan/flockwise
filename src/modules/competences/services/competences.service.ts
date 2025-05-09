import { Injectable } from '@nestjs/common';
import { CompetenceDto } from '../dto/competence.dto';
import { Competences, Prisma } from '@prisma/client';
import { CompetencesRepository } from '../repository/competences.repository';
import { CompetenceResponseDto } from '../dto/competenceReponse.dto';
import { QueryParams } from '@common/interfaces/reusable';
import { PaginationResponse } from '@common/helpers/pagination';
import { User } from '@modules/users/entities/user.entity';

@Injectable()
export class CompetencesService {
  constructor(private readonly competencesRepository: CompetencesRepository) {}

  async create(
    data: CompetenceDto,
    user: User,
  ): Promise<Competences | CompetenceResponseDto> {
    const exists = await this.findAll({ name: data.name }, user);
    if (exists.total !== 0) return exists.data[0];
    return this.competencesRepository.create(data);
  }

  async findAll(
    where: Prisma.CompetencesWhereInput,
    user: User,
    queryParams?: QueryParams,
  ): Promise<PaginationResponse<CompetenceResponseDto>> {
    return this.competencesRepository.findAll(where, user, queryParams);
  }

  async findOne(
    where: Prisma.CompetencesWhereUniqueInput,
  ): Promise<CompetenceResponseDto | null> {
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
}
