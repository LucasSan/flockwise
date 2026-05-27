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
import { ApiNoContentResponse, ApiNotFoundResponse } from '@nestjs/swagger';
import { PaginationQuery } from '@common/decorators/paginationQuery.decorator';
import { Pagination } from '@common/helpers/pagination';
import { ParseSortPipe } from '@common/pipes/sort.pipe';
import { QueryParams } from '@common/interfaces/reusable';
import { Prisma } from '@prisma/client';
import { RolesCompetenceService } from '../services/roles-competence.service';
import { RolesCompetenceDto } from '../dto/roles-competence.dto';
import { Permission } from '@auth/decorators/permission.decorator';
import { Permissions, Features } from '@common/constants/permissions.constants';
import { CacheKey } from '@common/decorators/cache.decorator';
import { CacheInterceptor } from 'src/interceptors/cache.interceptor';

@Controller('roles-competence')
export class RolesCompetenceController {
  constructor(
    private readonly rolesCompetenceService: RolesCompetenceService,
  ) {}

  @Post()
  @Permission({
    feature: Features.Competences,
    permissions: [Permissions.Competences.CREATE],
  })
  async create(@Body() body: RolesCompetenceDto) {
    const result = await this.rolesCompetenceService.create(body);
    return this.rolesCompetenceService.findOne({ id: result.id });
  }

  @Get()
  @UseInterceptors(CacheInterceptor)
  @CacheKey('roles-competence:list')
  @Permission({
    feature: Features.Competences,
    permissions: [Permissions.Competences.LIST],
  })
  async findAll(
    @PaginationQuery({ limit: 10, required: true }) pagination: Pagination,
    @Query('sort', new ParseSortPipe()) sort?: string,
  ) {
    const queryParams: QueryParams = {
      pagination,
      orderBy: sort as Prisma.RolesCompetenceOrderByWithRelationInput,
    };
    return this.rolesCompetenceService.findAll({}, queryParams);
  }

  @Get(':id')
  @ApiNotFoundResponse({
    description: 'Roles Competence not found!',
  })
  @Permission({
    feature: Features.Competences,
    permissions: [Permissions.Competences.LIST],
  })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const result = await this.rolesCompetenceService.findOne({ id });
    if (!result) throw new NotFoundException('Roles Competence not found!');
    return result;
  }

  @Patch(':id')
  @Permission({
    feature: Features.Competences,
    permissions: [Permissions.Competences.UPDATE],
  })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: RolesCompetenceDto,
  ) {
    await this.rolesCompetenceService.update({ id }, body);
    return this.rolesCompetenceService.findOne({ id });
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission({
    feature: Features.Competences,
    permissions: [Permissions.Competences.DELETE],
  })
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.rolesCompetenceService.delete({ id });
  }
}
