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
import { IdpService } from '../services/idps.service';
import { IdpDto } from '../dto/idp.dto';
import { Permission } from '../../../auth/decorators/permission.decorator';
import {
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiResponse,
} from '@nestjs/swagger';
import { IdpResponseDto } from '../dto/idpResponse.dto';
import { Pagination } from '@common/helpers/pagination';
import { PaginationQuery } from '@common/decorators/paginationQuery.decorator';
import { ParseSortPipe } from '@common/pipes/sort.pipe';
import {
  PaginatedServiceResponse,
  QueryParams,
} from '@common/interfaces/reusable';
import { Prisma } from '@prisma/client';

@Controller('idps')
export class IdpsController {
  constructor(private readonly idpService: IdpService) {}

  @Post()
  @ApiResponse({
    status: 201,
    description: 'Create Individual Development Plan',
    type: IdpResponseDto,
  })
  @Permission({
    feature: 'idps',
    permissions: ['idps:create'],
  })
  async create(@Body() body: IdpDto): Promise<IdpResponseDto> {
    const result = await this.idpService.create(body);
    return this.idpService.findOne({ id: result.id });
  }

  @Get()
  @ApiResponse({
    status: 200,
    description: 'List Individual Development Plan',
    type: [IdpResponseDto],
  })
  @Permission({
    feature: 'idps',
    permissions: ['idps:list'],
  })
  async findAll(
    @PaginationQuery({ limit: 10, required: true }) pagination: Pagination,
    @Query('sort', new ParseSortPipe()) sort?: string,
  ): Promise<PaginatedServiceResponse<IdpResponseDto>> {
    const queryParams: QueryParams = {
      pagination,
      orderBy: sort as Prisma.UserIDPOrderByWithRelationInput,
    };
    return this.idpService.findAll({}, queryParams);
  }

  @Get(':id')
  @ApiResponse({
    status: 200,
    description: 'Individual Development Plan by Id',
    type: IdpResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'Individual Development Plan not found!',
  })
  @Permission({
    feature: 'idps',
    permissions: ['idps:list'],
  })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<IdpResponseDto> {
    const result = await this.idpService.findOne({ id });
    if (!result)
      throw new NotFoundException('Individual Development Plan not found');
    return result;
  }

  @Patch(':id')
  @ApiResponse({
    status: 200,
    description: 'Update Individual Development Plan by Id',
    type: IdpResponseDto,
  })
  @Permission({
    feature: 'idps',
    permissions: ['idps:update'],
  })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: IdpDto,
  ): Promise<IdpResponseDto> {
    await this.idpService.update({ id }, body);
    return this.idpService.findOne({ id });
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission({
    feature: 'idps',
    permissions: ['idps:delete'],
  })
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.idpService.delete({ id });
  }
}
