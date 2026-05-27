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
import { OrganizationService } from '../services/organization.service';
import { OrganizationDto } from '../dto/organization.dto';
import { Permission } from '../../../auth/decorators/permission.decorator';
import { Permissions, Features } from '@common/constants/permissions.constants';
import {
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiResponse,
} from '@nestjs/swagger';
import { OrganizationResponseDto } from '../dto/organizationResponse.dto';
import { ParseSortPipe } from '@common/pipes/sort.pipe';
import { PaginationQuery } from '@common/decorators/paginationQuery.decorator';
import { Pagination } from '@common/helpers/pagination';
import { Prisma } from '@prisma/client';
import {
  PaginatedServiceResponse,
  QueryParams,
} from '@common/interfaces/reusable';
import { CacheInterceptor } from 'src/interceptors/cache.interceptor';
import { CacheKey } from '@common/decorators/cache.decorator';

@Controller('organization')
export class OrganizationController {
  constructor(private readonly organizationService: OrganizationService) {}

  @Post()
  @ApiResponse({
    status: 200,
    description: 'Create Organization',
    type: OrganizationResponseDto,
  })
  @Permission({
    feature: Features.Organization,
    permissions: [Permissions.Organization.CREATE],
  })
  async create(
    @Body() body: OrganizationDto,
  ): Promise<OrganizationResponseDto> {
    const result = await this.organizationService.create(body);
    return this.organizationService.findOne({ id: result.id });
  }

  @Get()
  @UseInterceptors(CacheInterceptor)
  @CacheKey('organization:list')
  @ApiResponse({
    status: 200,
    description: 'List Organizations',
    type: [OrganizationResponseDto],
  })
  @Permission({
    feature: Features.Organization,
    permissions: [Permissions.Organization.LIST],
  })
  async findAll(
    @PaginationQuery({ limit: 10, required: true }) pagination: Pagination,
    @Query('sort', new ParseSortPipe()) sort?: string,
  ): Promise<PaginatedServiceResponse<OrganizationResponseDto>> {
    const queryParams: QueryParams = {
      pagination,
      orderBy: sort as Prisma.OrganizationOrderByWithRelationInput,
    };
    return this.organizationService.findAll({}, queryParams);
  }

  @Get(':id')
  @ApiResponse({
    status: 200,
    description: 'Organization by Id',
    type: OrganizationResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'Evaluation not found!',
  })
  @Permission({
    feature: Features.Organization,
    permissions: [Permissions.Organization.LIST],
  })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<OrganizationResponseDto> {
    const result = await this.organizationService.findOne({ id });
    if (!result) throw new NotFoundException('Organization not found!');
    return result;
  }

  @Patch(':id')
  @ApiResponse({
    status: 200,
    description: 'Update Organization by Id',
    type: OrganizationResponseDto,
  })
  @Permission({
    feature: Features.Organization,
    permissions: [Permissions.Organization.UPDATE],
  })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: OrganizationDto,
  ): Promise<OrganizationResponseDto> {
    await this.organizationService.update({ id }, body);
    return this.organizationService.findOne({ id });
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission({
    feature: Features.Organization,
    permissions: [Permissions.Organization.DELETE],
  })
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.organizationService.delete({ id });
  }
}
