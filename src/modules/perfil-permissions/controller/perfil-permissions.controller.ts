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
  Query,
} from '@nestjs/common';
import { PerfilPermissionsService } from '../services/perfil-permissions.service';
import { CreatePerfilPermissionDto } from '../dto/create-perfil-permission.dto';
import { UpdatePerfilPermissionDto } from '../dto/update-perfil-permission.dto';
import { Permission } from '../../../auth/decorators/permission.decorator';
import { ApiNoContentResponse } from '@nestjs/swagger';
import { Pagination } from '@common/helpers/pagination';
import { PaginationQuery } from '@common/decorators/paginationQuery.decorator';
import { ParseSortPipe } from '@common/pipes/sort.pipe';
import { QueryParams } from '@common/interfaces/reusable';
import { Prisma } from '@prisma/client';

@Controller('perfil-permissions')
export class PerfilPermissionsController {
  constructor(
    private readonly perfilPermissionsService: PerfilPermissionsService,
  ) {}

  @Post()
  @Permission({
    feature: 'Perfil Permissions',
    permissions: ['perfil-permissions:create'],
  })
  async create(@Body() body: CreatePerfilPermissionDto) {
    const result = await this.perfilPermissionsService.create(body);
    return this.perfilPermissionsService.findOne({ id: result.id });
  }

  @Get()
  @Permission({
    feature: 'Perfil Permissions',
    permissions: ['perfil-permissions:list'],
  })
  async findAll(
    @PaginationQuery({ limit: 10, required: true }) pagination: Pagination,
    @Query('id', ParseIntPipe) id: number,
    @Query('sort', new ParseSortPipe()) sort?: string,
  ) {
    const queryParams: QueryParams = {
      pagination,
      orderBy: sort as Prisma.PerfilPermissionsOrderByWithRelationInput,
    };
    const result = await this.perfilPermissionsService.findAll(
      { id },
      queryParams,
    );
    return pagination.formatResponse(result);
  }

  @Get(':id')
  @Permission({
    feature: 'Perfil Permissions',
    permissions: ['perfil-permissions:list'],
  })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.perfilPermissionsService.findOne({ id });
  }

  @Patch(':id')
  @Permission({
    feature: 'Perfil Permissions',
    permissions: ['perfil-permissions:update'],
  })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdatePerfilPermissionDto[],
  ) {
    await this.perfilPermissionsService.update({ id }, body);
    return this.perfilPermissionsService.findOne({ id });
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission({
    feature: 'Perfil Permissions',
    permissions: ['perfil-permissions:delete'],
  })
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.perfilPermissionsService.delete({ id });
  }
}
