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
import { EvaluationCyclesService } from '../services/evaluation-cycles.service';
import { EvaluationCycleDto } from '../dto/evaluation-cycle.dto';
import { User } from '../../users/entities/user.entity';
import { CurrentUser } from '@auth/decorators/current-user.decorator';
import { Permission } from '@auth/decorators/permission.decorator';
import { Permissions, Features } from '@common/constants/permissions.constants';
import {
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiResponse,
} from '@nestjs/swagger';
import { EvaluationCycleResponseDto } from '../dto/evaluation-cycleResponse.dto';
import {
  PaginatedServiceResponse,
  QueryParams,
} from '@common/interfaces/reusable';
import { Pagination } from '@common/helpers/pagination';
import { PaginationQuery } from '@common/decorators/paginationQuery.decorator';
import { ParseSortPipe } from '@common/pipes/sort.pipe';
import { Prisma } from '@prisma/client';
import { IntDefaultValuePipe } from '@common/pipes/int.pipe';
import { CacheInterceptor } from 'src/interceptors/cache.interceptor';
import { CacheInvalidate, CacheKey } from '@common/decorators/cache.decorator';

@Controller('evaluation-cycles')
export class EvaluationCyclesController {
  constructor(
    private readonly evaluationCyclesService: EvaluationCyclesService,
  ) {}

  @Post()
  @ApiResponse({
    status: 201,
    description: 'Create Evaluation Cycle',
    type: EvaluationCycleResponseDto,
  })
  @Permission({
    feature: Features.EvaluationCycles,
    permissions: [Permissions.EvaluationCycles.CREATE],
  })
  async create(
    @Body() body: EvaluationCycleDto,
    @CurrentUser() user: User,
  ): Promise<EvaluationCycleResponseDto> {
    const result = await this.evaluationCyclesService.create(body, user);
    return this.evaluationCyclesService.findOne({ id: result.id }, user);
  }

  @Get()
  @UseInterceptors(CacheInterceptor)
  @CacheKey('evaluation-cycles:list')
  @ApiResponse({
    status: 200,
    description: 'List Evaluation Cycle',
    type: [EvaluationCycleResponseDto],
  })
  @Permission({
    feature: Features.EvaluationCycles,
    permissions: [Permissions.EvaluationCycles.LIST],
  })
  async findAll(
    @PaginationQuery({ limit: 10, required: true }) pagination: Pagination,
    @CurrentUser() user: User,
    @Query('sort', new ParseSortPipe()) sort?: string,
  ): Promise<PaginatedServiceResponse<EvaluationCycleResponseDto>> {
    const queryParams: QueryParams = {
      pagination,
      orderBy: sort as Prisma.EvaluationCycleOrderByWithRelationInput,
    };
    return this.evaluationCyclesService.findAll({}, user, queryParams);
  }

  @Get(':id')
  @ApiResponse({
    status: 200,
    description: 'Evaluation Cycle by Id',
    type: EvaluationCycleResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'Evaluation Cycle not found!',
  })
  @Permission({
    feature: Features.EvaluationCycles,
    permissions: [Permissions.EvaluationCycles.LIST],
  })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: User,
  ): Promise<EvaluationCycleResponseDto> {
    const result = await this.evaluationCyclesService.findOne({ id }, user);
    if (!result) throw new NotFoundException('Evaluation Cycle not found!');
    return result;
  }

  @Patch(':id')
  @UseInterceptors(CacheInterceptor)
  @CacheInvalidate('evaluation-cycles:list')
  @ApiResponse({
    status: 200,
    description: 'Update Evaluation Cycle by Id',
    type: EvaluationCycleResponseDto,
  })
  @Permission({
    feature: Features.EvaluationCycles,
    permissions: [Permissions.EvaluationCycles.UPDATE],
  })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: EvaluationCycleDto,
    @CurrentUser() user: User,
  ): Promise<EvaluationCycleResponseDto> {
    await this.evaluationCyclesService.update({ id }, body);
    return this.evaluationCyclesService.findOne({ id }, user);
  }

  @Delete(':id')
  @UseInterceptors(CacheInterceptor)
  @CacheInvalidate('evaluation-cycles:list')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission({
    feature: Features.EvaluationCycles,
    permissions: [Permissions.EvaluationCycles.DELETE],
  })
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.evaluationCyclesService.delete({ id });
  }

  @Get(':id/evaluations')
  @Permission({
    feature: Features.EvaluationCycles,
    permissions: [Permissions.EvaluationCycles.LIST],
  })
  async findEvaluationsByEvaluationCycleId(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: User,
  ) {
    return this.evaluationCyclesService.findEvaluationsByEvaluationCycleId(
      { id },
      user,
    );
  }

  @Get('stats/all')
  @Permission({
    feature: Features.EvaluationCycles,
    permissions: [Permissions.EvaluationCycles.LIST],
  })
  async getStats(
    @CurrentUser() user: User,
    @Query('id', new IntDefaultValuePipe()) id?: number,
  ) {
    const result = await this.evaluationCyclesService.getStats(
      (id && { id }) || {},
      user,
    );
    return {
      data: result,
      total: result.length,
    };
  }
}
