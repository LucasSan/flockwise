import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  ParseIntPipe,
  NotFoundException,
  Query,
} from '@nestjs/common';
import { ApiNoContentResponse, ApiNotFoundResponse } from '@nestjs/swagger';
import { PaginationQuery } from '@common/decorators/paginationQuery.decorator';
import { Pagination, PaginationResponse } from '@common/helpers/pagination';
import { ParseSortPipe } from '@common/pipes/sort.pipe';
import { QueryParams } from '@common/interfaces/reusable';
import { Prisma } from '@prisma/client';
import { CompetenceTypesService } from '../service/competence-types.service';
import { CompetenceTypesDto } from '../dto/competence-types.dto';
import { CompetenceTypesResponseDto } from '../dto/competence-typesResponse.dto';

@Controller('competence-types')
export class CompetenceTypesController {
  constructor(
    private readonly competenceTypesService: CompetenceTypesService,
  ) {}

  @Post()
  async create(
    @Body() body: CompetenceTypesDto,
  ): Promise<CompetenceTypesResponseDto> {
    const result = await this.competenceTypesService.create(body);
    return this.competenceTypesService.findOne({ id: result.id });
  }

  @Get()
  async findAll(
    @PaginationQuery({ limit: 10, required: true }) pagination: Pagination,
    @Query('sort', new ParseSortPipe()) sort?: string,
  ): Promise<PaginationResponse<CompetenceTypesResponseDto>> {
    const queryParams: QueryParams = {
      pagination,
      orderBy: sort as Prisma.CompetenceTypeOrderByWithRelationInput,
    };
    return this.competenceTypesService.findAll({}, queryParams);
  }

  @Get(':id')
  @ApiNotFoundResponse({
    description: 'Competence Type not found!',
  })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<CompetenceTypesResponseDto> {
    const result = await this.competenceTypesService.findOne({ id });
    if (!result) throw new NotFoundException('Competence Type not found!');
    return result;
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: CompetenceTypesDto,
  ): Promise<CompetenceTypesResponseDto> {
    await this.competenceTypesService.update({ id }, body);
    return this.competenceTypesService.findOne({ id });
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.competenceTypesService.delete({ id });
  }
}
