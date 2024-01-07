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
} from '@nestjs/common';
import { EvaluationItemCompetencesService } from '../services/evaluation-item-competences.service';
import { Permission } from '../../../auth/decorators/permission.decorator';
import { ApiNoContentResponse } from '@nestjs/swagger';
import { CurrentUser } from '@auth/decorators/current-user.decorator';
import { EvaluationItemCompetenceDto } from '../dto/evaluation-item-competence.dto';
import { User } from '@modules/users/entities/user.entity';
import { Pagination } from '@common/helpers/pagination';
import { PaginationQuery } from '@common/decorators/paginationQuery.decorator';
import { ParseSortPipe } from '@common/pipes/sort.pipe';
import { Prisma } from '@prisma/client';
import { QueryParams } from '@common/interfaces/reusable';

@Controller('evaluation-item-competences')
export class EvaluationItemCompetencesController {
  constructor(
    private readonly evaluationItemCompetencesService: EvaluationItemCompetencesService,
  ) {}

  @Get()
  @Permission('competences:list')
  async findAll(
    @PaginationQuery({ limit: 10, required: true }) pagination: Pagination,
    @Query('sort', new ParseSortPipe()) sort?: string,
  ) {
    const queryParams: QueryParams = {
      pagination,
      orderBy: sort as Prisma.EvaluationItemCompetencesOrderByWithRelationInput,
    };
    return this.evaluationItemCompetencesService.findAll({}, queryParams);
  }

  @Get(':id')
  @Permission('competences:list')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.evaluationItemCompetencesService.findOne({ id });
  }

  @Patch(':id')
  @Permission('competence:update')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body()
    body: EvaluationItemCompetenceDto,
    @CurrentUser() user: User,
  ) {
    return this.evaluationItemCompetencesService.update({ id }, body, user);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission('competences:delete')
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.evaluationItemCompetencesService.delete({ id });
  }
}
