import { Controller, Get, Query, UseInterceptors } from '@nestjs/common';
import { CurrentUser } from '../../../auth/decorators/current-user.decorator';
import { User } from '../../users/entities/user.entity';
import { Pagination } from '@common/helpers/pagination';
import { PaginationQuery } from '@common/decorators/paginationQuery.decorator';
import { ParseSortPipe } from '@common/pipes/sort.pipe';
import { QueryParams } from '@common/interfaces/reusable';
import { Prisma } from '@prisma/client';
import { EvaluationManagementService } from '../services/evaluation-management.service';
import { IntDefaultValuePipe } from '@common/pipes/int.pipe';
import { CacheInterceptor } from 'src/interceptors/cache.interceptor';
import { CacheKey } from '@common/decorators/cache.decorator';

@Controller('evaluation-management')
export class EvaluationManagementController {
  constructor(
    private readonly evaluationManagementService: EvaluationManagementService,
  ) {}

  @Get()
  @UseInterceptors(CacheInterceptor)
  @CacheKey('evaluation-management:list')
  async findAll(
    @PaginationQuery({ limit: 10, required: true }) pagination: Pagination,
    @CurrentUser() user: User,
    @Query('sort', new ParseSortPipe()) sort?: string,
    @Query('evaluationCycleId', new IntDefaultValuePipe())
    evaluationCycleId?: number,
  ) {
    const queryParams: QueryParams = {
      pagination,
      orderBy: sort as Prisma.EvaluationTypeOrderByWithRelationInput,
      evaluationCycleId,
    };
    return this.evaluationManagementService.findAll(user, queryParams);
  }
}
