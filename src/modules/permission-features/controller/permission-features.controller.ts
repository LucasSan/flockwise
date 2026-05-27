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
import { PermissionFeaturesService } from '../services/permission-features.service';
import { PermissionFeatureDto } from '../dto/permission-feature.dto';
import { Permission } from '../../../auth/decorators/permission.decorator';
import { Permissions, Features } from '@common/constants/permissions.constants';
import { ApiNoContentResponse } from '@nestjs/swagger';
import { Pagination } from '@common/helpers/pagination';
import { PaginationQuery } from '@common/decorators/paginationQuery.decorator';
import { ParseSortPipe } from '@common/pipes/sort.pipe';
import {
  PaginatedServiceResponse,
  QueryParams,
} from '@common/interfaces/reusable';
import { PermissionFeature, Prisma } from '@prisma/client';

@Controller('permission-features')
export class PermissionFeaturesController {
  constructor(
    private readonly permissionFeaturesService: PermissionFeaturesService,
  ) {}

  @Post()
  @Permission({
    feature: Features.PermissionFeatures,
    permissions: [Permissions.PermissionFeatures.CREATE],
  })
  async create(@Body() body: PermissionFeatureDto) {
    return this.permissionFeaturesService.create(body);
  }

  @Get()
  @Permission({
    feature: Features.PermissionFeatures,
    permissions: [Permissions.PermissionFeatures.LIST],
  })
  async findAll(
    @PaginationQuery({ limit: 10, required: true }) pagination: Pagination,
    @Query('sort', new ParseSortPipe()) sort?: string,
  ): Promise<PaginatedServiceResponse<PermissionFeature>> {
    const queryParams: QueryParams = {
      pagination,
      orderBy: sort as Prisma.PermissionFeatureOrderByWithRelationInput,
    };
    return this.permissionFeaturesService.findAll({}, queryParams);
  }

  @Get(':id')
  @Permission({
    feature: Features.PermissionFeatures,
    permissions: [Permissions.PermissionFeatures.LIST],
  })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.permissionFeaturesService.findOne({ id });
  }

  @Patch(':id')
  @Permission({
    feature: Features.PermissionFeatures,
    permissions: [Permissions.PermissionFeatures.UPDATE],
  })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: PermissionFeatureDto,
  ) {
    return this.permissionFeaturesService.update({ id }, body);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission({
    feature: Features.PermissionFeatures,
    permissions: [Permissions.PermissionFeatures.DELETE],
  })
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.permissionFeaturesService.delete({ id });
  }
}
