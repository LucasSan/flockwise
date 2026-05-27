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
import { EvaluationTypesService } from '../services/evaluation-types.service';
import { EvaluationTypeDto } from '../dto/evaluation-type.dto';
import { CurrentUser } from '../../../auth/decorators/current-user.decorator';
import { User } from '../../users/entities/user.entity';
import {
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiResponse,
} from '@nestjs/swagger';
import { EvaluationTypeResponseDto } from '../dto/evaluation-typeResponse.dto';
import { Pagination } from '@common/helpers/pagination';
import { PaginationQuery } from '@common/decorators/paginationQuery.decorator';
import { ParseSortPipe } from '@common/pipes/sort.pipe';
import {
  PaginatedServiceResponse,
  QueryParams,
} from '@common/interfaces/reusable';
import { Prisma } from '@prisma/client';
import { Permission } from '@auth/decorators/permission.decorator';
import { Permissions, Features } from '@common/constants/permissions.constants';

@Controller('evaluation-types')
export class EvaluationTypesController {
  constructor(
    private readonly evaluationTypesService: EvaluationTypesService,
  ) {}

  @Post()
  @ApiResponse({
    status: 200,
    description: 'Create Evaluation Type',
    type: EvaluationTypeResponseDto,
  })
  @Permission({
    feature: Features.EvaluationTypes,
    permissions: [Permissions.EvaluationTypes.CREATE],
  })
  async create(
    @Body() body: EvaluationTypeDto,
    @CurrentUser() user: User,
  ): Promise<EvaluationTypeResponseDto> {
    const result = await this.evaluationTypesService.create(body, user);
    return this.evaluationTypesService.findOne({ id: result.id }, user);
  }

  @Get()
  @ApiResponse({
    status: 200,
    description: 'List Evaluation Type',
    type: [EvaluationTypeResponseDto],
  })
  @Permission({
    feature: Features.EvaluationTypes,
    permissions: [Permissions.EvaluationTypes.LIST],
  })
  async findAll(
    @PaginationQuery({ limit: 10, required: true }) pagination: Pagination,
    @CurrentUser() user: User,
    @Query('sort', new ParseSortPipe()) sort?: string,
  ): Promise<PaginatedServiceResponse<EvaluationTypeResponseDto>> {
    const queryParams: QueryParams = {
      pagination,
      orderBy: sort as Prisma.EvaluationTypeOrderByWithRelationInput,
    };
    return this.evaluationTypesService.findAll(user, queryParams);
  }

  @Get(':id')
  @ApiResponse({
    status: 200,
    description: 'Evaluation Type by Id',
    type: EvaluationTypeResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'Evaluation Type not found!',
  })
  @Permission({
    feature: Features.EvaluationTypes,
    permissions: [Permissions.EvaluationTypes.LIST],
  })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: User,
  ): Promise<EvaluationTypeResponseDto> {
    const result = await this.evaluationTypesService.findOne({ id }, user);
    if (!result) throw new NotFoundException('Evaluation Type not found!');
    return result;
  }

  @Patch(':id')
  @ApiResponse({
    status: 200,
    description: 'Update Evaluation Type by Id',
    type: EvaluationTypeResponseDto,
  })
  @Permission({
    feature: Features.EvaluationTypes,
    permissions: [Permissions.EvaluationTypes.UPDATE],
  })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: EvaluationTypeDto,
    @CurrentUser() user: User,
  ): Promise<EvaluationTypeResponseDto> {
    await this.evaluationTypesService.update({ id }, body, user);
    return this.evaluationTypesService.findOne({ id }, user);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission({
    feature: Features.EvaluationTypes,
    permissions: [Permissions.EvaluationTypes.DELETE],
  })
  async delete(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: User,
  ): Promise<void> {
    await this.evaluationTypesService.delete({ id }, user);
  }
}
