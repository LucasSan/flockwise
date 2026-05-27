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
import { EvaluationsService } from '../services/evaluations.service';
import { EvaluationDto } from '../dto/evaluation.dto';
import { Permission } from '../../../auth/decorators/permission.decorator';
import { Permissions, Features } from '@common/constants/permissions.constants';
import {
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiResponse,
} from '@nestjs/swagger';
import { EvaluationResponseDto } from '../dto/evaluationResponse.dto';
import {
  PaginatedServiceResponse,
  QueryParams,
} from '@common/interfaces/reusable';
import { Prisma } from '@prisma/client';
import { ParseSortPipe } from '@common/pipes/sort.pipe';
import { Pagination } from '@common/helpers/pagination';
import { PaginationQuery } from '@common/decorators/paginationQuery.decorator';
import { IntDefaultValuePipe } from '@common/pipes/int.pipe';
import { CurrentUser } from '@auth/decorators/current-user.decorator';
import { User } from '@modules/users/entities/user.entity';
import { CacheInterceptor } from 'src/interceptors/cache.interceptor';
import { CacheKey } from '@common/decorators/cache.decorator';

@Controller('evaluations')
export class EvaluationsController {
  constructor(private readonly evaluationsService: EvaluationsService) {}

  @Post()
  @ApiResponse({
    status: 201,
    description: 'Create Evaluation',
    type: EvaluationResponseDto,
  })
  @Permission({
    feature: Features.Evaluations,
    permissions: [Permissions.Evaluations.CREATE],
  })
  async create(@Body() body: EvaluationDto, @CurrentUser() user: User) {
    const result = await this.evaluationsService.create(body, user);
    return this.evaluationsService.findOne({ id: result.id });
  }

  @Get()
  @UseInterceptors(CacheInterceptor)
  @CacheKey('evaluations:list')
  @ApiResponse({
    status: 200,
    description: 'List Evaluations',
    type: [EvaluationResponseDto],
  })
  @Permission({
    feature: Features.Evaluations,
    permissions: [Permissions.Evaluations.LIST],
  })
  async findAll(
    @PaginationQuery({ limit: 10, required: true }) pagination: Pagination,
    @CurrentUser() user: User,
    @Query('evaluationCycleId', new ParseIntPipe()) evaluationCycleId: number,
    @Query('sort', new ParseSortPipe()) sort?: string,
  ): Promise<PaginatedServiceResponse<EvaluationResponseDto>> {
    const queryParams: QueryParams = {
      pagination,
      orderBy: sort as Prisma.EvaluationOrderByWithRelationInput,
    };
    const where: Prisma.EvaluationWhereInput = {
      evaluationCycleId,
    };
    return this.evaluationsService.findAll(where, user, queryParams);
  }

  @Get('feedback')
  @Permission({
    feature: Features.Evaluations,
    permissions: [Permissions.Evaluations.LIST],
  })
  async findFeedbackList(
    @PaginationQuery({ limit: 10, required: true }) pagination: Pagination,
    @CurrentUser() user: User,
    @Query('evaluationCycleId', new IntDefaultValuePipe())
    evaluationCycleId: number,
    @Query('sort', new ParseSortPipe()) sort?: string,
    @Query('evaluatedId', new IntDefaultValuePipe()) evaluatedId?: number,
  ) {
    const queryParams: QueryParams = {
      pagination,
      orderBy: sort as Prisma.UserScoreOrderByWithRelationInput,
    };
    return this.evaluationsService.findFeedbackList(
      { evaluationCycleId },
      user,
      evaluatedId,
      queryParams,
    );
  }

  @Get('feedback/:evaluatedId')
  @Permission({
    feature: Features.Evaluations,
    permissions: [Permissions.Evaluations.LIST],
  })
  async findFeedbackByEvaluatedId(
    @Param('evaluatedId', new IntDefaultValuePipe()) evaluatedId: number,
    @Query('evaluationCycleId', new IntDefaultValuePipe())
    evaluationCycleId: number,
    @CurrentUser() user: User,
  ) {
    return this.evaluationsService.findFeedbackByEvaluatedId(
      { evaluatedId, evaluationCycleId },
      user,
    );
  }

  @Get(':id')
  @ApiResponse({
    status: 200,
    description: 'Evaluation by Id',
    type: EvaluationResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'Evaluation not found!',
  })
  @Permission({
    feature: Features.Evaluations,
    permissions: [Permissions.Evaluations.LIST],
  })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<EvaluationResponseDto> {
    const result = await this.evaluationsService.findOne({ id });
    if (!result) throw new NotFoundException('Evaluation not found!');
    return result;
  }

  @Get(':id/item-competences')
  @Permission({
    feature: Features.Evaluations,
    permissions: [Permissions.Evaluations.LIST],
  })
  async findItemCompetencesByEvaluationId(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: User,
  ) {
    return this.evaluationsService.findItemCompetencesByEvaluationId(
      { id },
      user,
    );
  }

  @Patch(':id')
  @ApiResponse({
    status: 200,
    description: 'Update Evaluation by Id',
    type: EvaluationResponseDto,
  })
  @Permission({
    feature: Features.Evaluations,
    permissions: [Permissions.Evaluations.UPDATE],
  })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: EvaluationDto,
  ) {
    await this.evaluationsService.update({ id }, body);
    return this.evaluationsService.findOne({ id });
  }

  @Patch('reopen/:id')
  @ApiResponse({
    status: 200,
    description: 'Update Evaluation Status by Id',
    type: EvaluationResponseDto,
  })
  @Permission({
    feature: Features.Evaluations,
    permissions: [Permissions.Evaluations.UPDATE],
  })
  async updateStatus(@Param('id', ParseIntPipe) id: number) {
    await this.evaluationsService.updateStatus({ id });
    return this.evaluationsService.findOne({ id });
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission({
    feature: Features.Evaluations,
    permissions: [Permissions.Evaluations.DELETE],
  })
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.evaluationsService.delete({ id });
  }
}
