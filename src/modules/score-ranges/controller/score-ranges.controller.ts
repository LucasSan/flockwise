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
import { ScoreRangesService } from '../services/score-ranges.service';
import { GroupScoreRangeDto } from '../dto/score-range.dto';
import { Permission } from '../../../auth/decorators/permission.decorator';
import { Permissions, Features } from '@common/constants/permissions.constants';
import { CurrentUser } from '@auth/decorators/current-user.decorator';
import { User } from '@modules/users/entities/user.entity';
import { ApiNoContentResponse, ApiResponse } from '@nestjs/swagger';
import { ScoreRangeResponseDto } from '../dto/score-rangeResponse.dto';
import { PaginationQuery } from '@common/decorators/paginationQuery.decorator';
import { Pagination } from '@common/helpers/pagination';
import { ParseSortPipe } from '@common/pipes/sort.pipe';
import { QueryParams } from '@common/interfaces/reusable';
import { Prisma } from '@prisma/client';

@Controller('score-ranges')
export class ScoreRangesController {
  constructor(private readonly scoreRangesService: ScoreRangesService) {}

  @Post()
  @ApiResponse({
    status: 201,
    description: 'Create Score Range',
    type: ScoreRangeResponseDto,
  })
  @Permission({
    feature: Features.EvaluationCycles,
    permissions: [Permissions.EvaluationCycles.CREATE],
  })
  async create(@Body() body: GroupScoreRangeDto, @CurrentUser() user: User) {
    await this.scoreRangesService.create(body, user);
    return this.scoreRangesService.findAll({}, user, {
      pagination: new Pagination(0, 10),
    });
  }

  @Get()
  @ApiResponse({
    status: 200,
    description: 'List Score Range',
    type: [ScoreRangeResponseDto],
  })
  @Permission({
    feature: Features.EvaluationCycles,
    permissions: [Permissions.EvaluationCycles.LIST],
  })
  async findAll(
    @PaginationQuery({ limit: 10, required: true }) pagination: Pagination,
    @CurrentUser() user: User,
    @Query('sort', new ParseSortPipe()) sort?: string,
  ) {
    const queryParams: QueryParams = {
      pagination,
      orderBy: sort as Prisma.ScoreRangeOrderByWithRelationInput,
    };
    return this.scoreRangesService.findAll({}, user, queryParams);
  }

  @Patch(':id')
  @ApiResponse({
    status: 200,
    description: 'Score Range by Id',
    type: ScoreRangeResponseDto,
  })
  @Permission({
    feature: Features.EvaluationCycles,
    permissions: [Permissions.EvaluationCycles.UPDATE],
  })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: GroupScoreRangeDto,
    @CurrentUser() user: User,
  ) {
    await this.scoreRangesService.update({ id }, body);
    return this.scoreRangesService.findAll({ id }, user, {
      pagination: new Pagination(0, 10),
    });
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission({
    feature: Features.EvaluationCycles,
    permissions: [Permissions.EvaluationCycles.DELETE],
  })
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.scoreRangesService.delete({ id });
  }
}
