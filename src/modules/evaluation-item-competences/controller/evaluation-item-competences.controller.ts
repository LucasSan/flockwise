import {
  Controller,
  Get,
  Param,
  Delete,
  ParseIntPipe,
  HttpCode,
  Patch,
  Body,
  Query,
  UseInterceptors,
} from '@nestjs/common';
import { EvaluationItemCompetencesService } from '../services/evaluation-item-competences.service';
import { ApiNoContentResponse } from '@nestjs/swagger';
import { CurrentUser } from '@auth/decorators/current-user.decorator';
import { EvaluationItemCompetenceUpdateDto } from '../dto/evaluation-item-competence.dto';
import { User } from '@modules/users/entities/user.entity';
import { Pagination } from '@common/helpers/pagination';
import { PaginationQuery } from '@common/decorators/paginationQuery.decorator';
import { ParseSortPipe } from '@common/pipes/sort.pipe';
import { EvaluationStatusEnum, Prisma } from '@prisma/client';
import { QueryParams } from '@common/interfaces/reusable';
import { EvaluationsRepository } from '@modules/evaluations/repository/evaluations.repository';
import { Permission } from '@auth/decorators/permission.decorator';
import { CacheInterceptor } from 'src/interceptors/cache.interceptor';
import { CacheKey } from '@common/decorators/cache.decorator';

@Controller('evaluation-item-competences')
export class EvaluationItemCompetencesController {
  constructor(
    private readonly evaluationItemCompetencesService: EvaluationItemCompetencesService,
    private readonly evaluationsRepository: EvaluationsRepository,
  ) {}

  @Get()
  @UseInterceptors(CacheInterceptor)
  @CacheKey('evaluation-item-competences:list')
  @Permission({
    feature: 'Evaluations',
    permissions: ['evaluations:list'],
  })
  async findAll(
    @PaginationQuery({ limit: 10, required: true }) pagination: Pagination,
    @CurrentUser() user: User,
    @Query('sort', new ParseSortPipe()) sort?: string,
  ) {
    const queryParams: QueryParams = {
      pagination,
      orderBy: sort as Prisma.EvaluationItemCompetencesOrderByWithRelationInput,
    };
    return this.evaluationItemCompetencesService.findAll({}, user, queryParams);
  }

  @Get(':id')
  @Permission({
    feature: 'Evaluations',
    permissions: ['evaluations:list'],
  })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.evaluationItemCompetencesService.findOne({ id });
  }

  @Patch()
  @Permission({
    feature: 'Evaluations',
    permissions: ['evaluations:update'],
  })
  async update(
    @Body() body: EvaluationItemCompetenceUpdateDto,
    @CurrentUser() user: User,
  ) {
    await this.evaluationItemCompetencesService.update(body, user);
    await this.evaluationsRepository.update(
      {
        id: body.evaluationId,
      },
      {
        status: EvaluationStatusEnum.COMPLETED,
        strength: body.strength,
        improvement: body.improvement,
      },
    );
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission({
    feature: 'Evaluations',
    permissions: ['evaluations:delete'],
  })
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.evaluationItemCompetencesService.delete({ id });
  }
}
