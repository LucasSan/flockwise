import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import {
  PaginatedServiceResponse,
  QueryParams,
} from '@common/interfaces/reusable';
import { RolesCompetenceRepository } from '../repository/roles-competence.repository';
import { RolesCompetenceDto } from '../dto/roles-competence.dto';
import { RolesCompetenceResponseDto } from '../dto/roles-competenceResponse.dto';

@Injectable()
export class RolesCompetenceService {
  constructor(
    private readonly rolesCompetenceRepository: RolesCompetenceRepository,
  ) {}
  async create(data: RolesCompetenceDto) {
    return this.rolesCompetenceRepository.create(data);
  }

  async findAll(
    where: Prisma.RolesCompetenceWhereInput,
    queryParams?: QueryParams,
  ): Promise<PaginatedServiceResponse<RolesCompetenceResponseDto>> {
    const result = await this.rolesCompetenceRepository.findAll(
      where,
      queryParams,
    );
    const model: Array<RolesCompetenceResponseDto> = [];
    for (const item of result.data) {
      const found = model.find((role) => role.roleId === item.roleId);
      if (found) {
        found.competences.push({
          id: item.competence.id,
          name: item.competence.name,
        });
        continue;
      }

      model.push({
        roleId: item.roleId,
        competences: [
          {
            id: item.competence.id,
            name: item.competence.name,
          },
        ],
      });
    }

    return {
      data: model.length ? model : [],
      total: model.length,
    };
  }

  async findOne(where: Prisma.RolesCompetenceWhereUniqueInput) {
    return this.rolesCompetenceRepository.findOne(where);
  }

  async update(
    where: Prisma.RolesCompetenceWhereUniqueInput,
    data: RolesCompetenceDto,
  ) {
    return this.rolesCompetenceRepository.update(where, data);
  }

  async delete(where: Prisma.RolesCompetenceWhereUniqueInput): Promise<void> {
    await this.rolesCompetenceRepository.delete(where);
  }
}
