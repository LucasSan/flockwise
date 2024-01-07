import { Injectable } from '@nestjs/common';
import { ItemCompetenceDto } from '../dto/item-competence.dto';
import { ItemCompetences, Prisma } from '@prisma/client';
import { ItemCompetencesRepository } from '../repository/item-competences.repository';
import { ItemCompetenceResponseDto } from '../dto/item-competenceResponse.dto';
import {
  PaginatedServiceResponse,
  QueryParams,
} from '@common/interfaces/reusable';

@Injectable()
export class ItemCompetencesService {
  constructor(
    private readonly itemCompetencesRepository: ItemCompetencesRepository,
  ) {}
  async create(data: ItemCompetenceDto): Promise<ItemCompetences> {
    return this.itemCompetencesRepository.create(data);
  }

  async findAll(
    where: Prisma.ItemCompetencesWhereInput,
    queryParams: QueryParams,
  ): Promise<PaginatedServiceResponse<ItemCompetenceResponseDto>> {
    return this.itemCompetencesRepository.findAll(where, queryParams);
  }

  async findOne(
    where: Prisma.ItemCompetencesWhereUniqueInput,
  ): Promise<ItemCompetenceResponseDto | null> {
    return this.itemCompetencesRepository.findOne(where);
  }

  async update(
    where: Prisma.ItemCompetencesWhereUniqueInput,
    data: ItemCompetenceDto,
  ): Promise<ItemCompetences> {
    return this.itemCompetencesRepository.update(where, data);
  }

  async delete(where: Prisma.ItemCompetencesWhereUniqueInput): Promise<void> {
    await this.itemCompetencesRepository.delete(where);
  }

  async findItemCompetencesByCompetenceId(
    where: Prisma.ItemCompetencesWhereInput,
    queryParams?: QueryParams,
  ): Promise<PaginatedServiceResponse<ItemCompetenceResponseDto>> {
    return this.findAll(where, queryParams);
  }
}
