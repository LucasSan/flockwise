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
} from '@nestjs/common';
import { FeaturesService } from '../services/features.service';
import { FeatureDto } from '../dto/feature.dto';
import { Permission } from '../../../auth/decorators/permission.decorator';
import { Permissions, Features } from '@common/constants/permissions.constants';
import {
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiResponse,
} from '@nestjs/swagger';
import { FeatureResponseDto } from '../dto/featureResponse.dto';
import { PaginationQuery } from '@common/decorators/paginationQuery.decorator';
import { Pagination } from '@common/helpers/pagination';
import { ParseSortPipe } from '@common/pipes/sort.pipe';
import {
  PaginatedServiceResponse,
  QueryParams,
} from '@common/interfaces/reusable';
import { Prisma } from '@prisma/client';

@Controller('features')
export class FeaturesController {
  constructor(private readonly featuresService: FeaturesService) {}

  @Post()
  @ApiResponse({
    status: 201,
    description: 'Create Feature',
    type: FeatureResponseDto,
  })
  @Permission({
    feature: Features.Features,
    permissions: [Permissions.Features.CREATE],
  })
  async create(@Body() body: FeatureDto): Promise<FeatureResponseDto> {
    const result = await this.featuresService.create(body);
    return this.featuresService.findOne({ id: result.id });
  }

  @Get()
  @ApiResponse({
    status: 200,
    description: 'List Features',
    type: [FeatureResponseDto],
  })
  @Permission({
    feature: Features.Features,
    permissions: [Permissions.Features.LIST],
  })
  async findAll(
    @PaginationQuery({ limit: 10, required: true }) pagination: Pagination,
    @Query('sort', new ParseSortPipe()) sort?: string,
  ): Promise<PaginatedServiceResponse<FeatureResponseDto>> {
    const queryParams: QueryParams = {
      pagination,
      orderBy: sort as Prisma.FeatureOrderByWithRelationInput,
    };
    return this.featuresService.findAll({}, queryParams);
  }

  @Get(':id')
  @ApiResponse({
    status: 200,
    description: 'Feature by Id',
    type: FeatureResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'Feature not found!',
  })
  @Permission({
    feature: Features.Features,
    permissions: [Permissions.Features.LIST],
  })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<FeatureResponseDto> {
    const result = await this.featuresService.findOne({ id });
    if (!result) throw new NotFoundException('Feature not found!');
    return result;
  }

  @Patch(':id')
  @ApiResponse({
    status: 200,
    description: 'Update Feature by Id',
    type: FeatureResponseDto,
  })
  @Permission({
    feature: Features.Features,
    permissions: [Permissions.Features.UPDATE],
  })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: FeatureDto,
  ): Promise<FeatureResponseDto> {
    await this.featuresService.update({ id }, body);
    return this.featuresService.findOne({ id });
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission({
    feature: Features.Features,
    permissions: [Permissions.Features.DELETE],
  })
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.featuresService.delete({ id });
  }
}
