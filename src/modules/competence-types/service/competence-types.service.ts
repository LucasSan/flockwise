import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { QueryParams } from '@common/interfaces/reusable';
import { PaginationResponse } from '@common/helpers/pagination';
import { CompetenceTypesRepository } from '../repository/competence-types.repository';
import { CompetenceTypesDto } from '../dto/competence-types.dto';
import { CompetenceTypesResponseDto } from '../dto/competence-typesResponse.dto';
import { User } from '@modules/users/entities/user.entity';

@Injectable()
export class CompetenceTypesService {
  constructor(
    private readonly competenceTypesRepository: CompetenceTypesRepository,
  ) {}

  async create(
    data: CompetenceTypesDto,
    user: User,
  ): Promise<CompetenceTypesResponseDto> {
    const exists = await this.findAll({ name: data.name }, user);
    if (exists.total !== 0) return exists.data[0];
    return this.competenceTypesRepository.create(data, user);
  }

  async findAll(
    where: Prisma.CompetenceTypeWhereInput,
    user: User,
    queryParams?: QueryParams,
  ): Promise<PaginationResponse<CompetenceTypesResponseDto>> {
    return this.competenceTypesRepository.findAll(where, user, queryParams);
  }

  async findOne(
    where: Prisma.CompetenceTypeWhereUniqueInput,
  ): Promise<CompetenceTypesResponseDto | null> {
    return this.competenceTypesRepository.findOne(where);
  }

  async update(
    where: Prisma.CompetenceTypeWhereUniqueInput,
    data: CompetenceTypesDto,
  ): Promise<CompetenceTypesResponseDto> {
    return this.competenceTypesRepository.update(where, data);
  }

  async delete(where: Prisma.CompetenceTypeWhereUniqueInput): Promise<void> {
    await this.competenceTypesRepository.delete(where);
  }
}
