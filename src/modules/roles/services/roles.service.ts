import { Injectable } from '@nestjs/common';
import { User } from '../../users/entities/user.entity';
import { RoleDto } from '../dto/role.dto';
import { Competences, Prisma, Roles } from '@prisma/client';
import { RolesRepository } from '../repository/roles.repository';
import { RoleResponseDto } from '../dto/roleResponse.dto';
import {
  PaginatedServiceResponse,
  QueryParams,
} from '@common/interfaces/reusable';

@Injectable()
export class RolesService {
  constructor(private readonly rolesRepository: RolesRepository) {}
  async create(data: RoleDto): Promise<Roles> {
    return this.rolesRepository.create(data);
  }

  async findAll(
    user: User,
    queryParams?: QueryParams,
  ): Promise<PaginatedServiceResponse<RoleResponseDto>> {
    return this.rolesRepository.findAll(user, queryParams);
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

  async findCompetencesByRole(
    where: Prisma.RolesWhereInput,
  ): Promise<Array<Roles & { competences: Array<Competences> }>> {
    return this.rolesRepository.findCompetencesByRole(where);
  }
}
