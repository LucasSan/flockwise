import { Injectable } from '@nestjs/common';
import { ItemCompetenceDto } from '../dto/item-competence.dto';
import { ItemCompetences, Prisma } from '@prisma/client';
import { ItemCompetencesRepository } from '../repository/item-competences.repository';
import { ItemCompetenceResponseDto } from '../dto/item-competenceResponse.dto';
import {
  PaginatedServiceResponse,
  QueryParams,
} from '@common/interfaces/reusable';
import { User } from '@modules/users/entities/user.entity';

@Injectable()
export class ItemCompetencesService {
  constructor(
    private readonly itemCompetencesRepository: ItemCompetencesRepository,
  ) {}
  async create(
    data: ItemCompetenceDto,
    user: User,
  ): Promise<ItemCompetences | ItemCompetenceResponseDto> {
    const exists = await this.findAll(
      { name: data.name, competenceId: data.competenceId },
      user,
    );
    if (exists.total !== 0) return exists.data[0];
    return this.itemCompetencesRepository.create(data);
  }

  async findAll(
    where: Prisma.ItemCompetencesWhereInput,
    user: User,
    queryParams?: QueryParams,
  ): Promise<PaginatedServiceResponse<ItemCompetenceResponseDto>> {
    const result = await this.itemCompetencesRepository.findAll(
      where,
      user,
      queryParams,
    );
    this.formatItemCompetenceResponse(result);
    return result;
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
    user: User,
    queryParams?: QueryParams,
  ): Promise<PaginatedServiceResponse<ItemCompetenceResponseDto>> {
    return this.findAll(where, user, queryParams);
  }

  formatItemCompetenceResponse(data) {
    for (const itemCompetence of data.data) {
      const { rolesItemCompetence } = itemCompetence;
      const result = [];
      for (const item of rolesItemCompetence) {
        const { rolesCompetences } = item;
        result.push({
          id: rolesCompetences.roles.id,
          name: rolesCompetences.roles.name,
        });
      }
      itemCompetence.roles = result;
      delete itemCompetence.rolesItemCompetence;
    }
    return data;
  }
}
