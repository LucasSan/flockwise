import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  HttpCode,
  NotFoundException,
  Query,
  UseInterceptors,
} from '@nestjs/common';
import { RolesService } from '../services/roles.service';
import { RoleDto } from '../dto/role.dto';
import { User } from '../../users/entities/user.entity';
import { CurrentUser } from '@auth/decorators/current-user.decorator';
import { Permission } from '@auth/decorators/permission.decorator';
import { Permissions, Features } from '@common/constants/permissions.constants';
import {
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiResponse,
} from '@nestjs/swagger';
import { RoleResponseDto } from '../dto/roleResponse.dto';
import { Pagination } from '@common/helpers/pagination';
import { PaginationQuery } from '@common/decorators/paginationQuery.decorator';
import { ParseSortPipe } from '@common/pipes/sort.pipe';
import { Prisma } from '@prisma/client';
import {
  PaginatedServiceResponse,
  QueryParams,
} from '@common/interfaces/reusable';
import { CacheInterceptor } from 'src/interceptors/cache.interceptor';
import { CacheKey } from '@common/decorators/cache.decorator';

@Controller('roles')
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  @Post()
  @ApiResponse({
    status: 201,
    description: 'Create Role',
    type: RoleResponseDto,
  })
  @Permission({
    feature: Features.Roles,
    permissions: [Permissions.Roles.CREATE],
  })
  async create(
    @Body() body: RoleDto,
    @CurrentUser() user: User,
  ): Promise<RoleResponseDto> {
    const result = await this.rolesService.create(body, user);
    return this.rolesService.findOne({ id: result.id });
  }

  @Get()
  @UseInterceptors(CacheInterceptor)
  @CacheKey('roles:list')
  @ApiResponse({
    status: 200,
    description: 'List Roles',
    type: [RoleResponseDto],
  })
  @Permission({
    feature: Features.Roles,
    permissions: [Permissions.Roles.LIST],
  })
  async findAll(
    @PaginationQuery({ limit: 10, required: true }) pagination: Pagination,
    @CurrentUser() user: User,
    @Query('sort', new ParseSortPipe()) sort?: string,
  ): Promise<PaginatedServiceResponse<RoleResponseDto>> {
    const queryParams: QueryParams = {
      pagination,
      orderBy: sort as Prisma.RolesOrderByWithRelationInput,
    };
    return this.rolesService.findAll({}, user, queryParams);
  }

  @Get(':id')
  @ApiResponse({
    status: 200,
    description: 'Role by Id',
    type: RoleResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'Role not found!',
  })
  @Permission({
    feature: Features.Roles,
    permissions: [Permissions.Roles.LIST],
  })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<RoleResponseDto> {
    const result = await this.rolesService.findOne({ id });
    if (!result) throw new NotFoundException('Role not found!');
    return result;
  }

  @Patch(':id')
  @ApiResponse({
    status: 200,
    description: 'Update Role by Id',
    type: RoleResponseDto,
  })
  @Permission({
    feature: Features.Roles,
    permissions: [Permissions.Roles.UPDATE],
  })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: RoleDto,
  ): Promise<RoleResponseDto> {
    await this.rolesService.update({ id }, body);
    return this.rolesService.findOne({ id });
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission({
    feature: Features.Roles,
    permissions: [Permissions.Roles.DELETE],
  })
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.rolesService.delete({ id });
  }

  @Get(':id/competences')
  @Permission({
    feature: Features.Roles,
    permissions: [Permissions.Roles.LIST],
  })
  async findCompetencesByRole(@Param('id', ParseIntPipe) id: number) {
    return this.rolesService.findCompetencesByRole({ id });
  }
}
