import { Injectable } from '@nestjs/common';
import { User } from '../../users/entities/user.entity';
import { RoleDto } from '../dto/role.dto';
import { Prisma, Roles } from '@prisma/client';
import { RolesRepository } from '../repository/roles.repository';
import { RoleResponseDto } from '../dto/roleResponse.dto';
import {
  PaginatedServiceResponse,
  QueryParams,
} from '@common/interfaces/reusable';

@Injectable()
export class RolesService {
  constructor(private readonly rolesRepository: RolesRepository) {}
  async create(data: RoleDto, user?: User): Promise<Roles | RoleResponseDto> {
    const exists = await this.findAll(
      { name: data.name, departmentId: data.departmentId },
      user,
    );
    if (exists.total !== 0) return exists.data[0];
    return this.rolesRepository.create(data);
  }

  async findAll(
    where: Prisma.RolesWhereInput,
    user?: User,
    queryParams?: QueryParams,
  ): Promise<PaginatedServiceResponse<RoleResponseDto>> {
    return this.rolesRepository.findAll(where, user, queryParams);
  }

  async findOne(
    where: Prisma.RolesWhereUniqueInput,
  ): Promise<RoleResponseDto | null> {
    return this.rolesRepository.findOne(where);
  }

  async update(
    where: Prisma.RolesWhereUniqueInput,
    data: RoleDto,
  ): Promise<Roles> {
    return this.rolesRepository.update(where, data);
  }

  async delete(where: Prisma.RolesWhereUniqueInput): Promise<void> {
    await this.rolesRepository.delete(where);
  }

  async findCompetencesByRole(where: Prisma.RolesWhereInput) {
    const data = await this.rolesRepository.findCompetencesByRole(where);
    const model = [];
    for (const item of data) {
      const found = model.find((role) => role.roleId === where.id);
      if (found) {
        found.competences.push({
          id: item.competence.id,
          name: item.competence.name,
        });
        continue;
      }

      model.push({
        roleId: where.id,
        competences: [
          {
            id: item.competence.id,
            name: item.competence.name,
          },
        ],
      });
    }

    return model;
  }
}
