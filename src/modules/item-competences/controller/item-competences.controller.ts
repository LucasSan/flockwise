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
import { ItemCompetencesService } from '../services/item-competences.service';
import { ItemCompetenceDto } from '../dto/item-competence.dto';
import { Permission } from '@auth/decorators/permission.decorator';
import { Permissions, Features } from '@common/constants/permissions.constants';
import {
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiResponse,
} from '@nestjs/swagger';
import { ItemCompetenceResponseDto } from '../dto/item-competenceResponse.dto';
import {
  PaginatedServiceResponse,
  QueryParams,
} from '@common/interfaces/reusable';
import { Prisma } from '@prisma/client';
import { PaginationQuery } from '@common/decorators/paginationQuery.decorator';
import { Pagination } from '@common/helpers/pagination';
import { ParseSortPipe } from '@common/pipes/sort.pipe';
import { IntDefaultValuePipe } from '@common/pipes/int.pipe';
import { User } from '@modules/users/entities/user.entity';
import { CurrentUser } from '@auth/decorators/current-user.decorator';
import { CacheInterceptor } from 'src/interceptors/cache.interceptor';
import { CacheKey } from '@common/decorators/cache.decorator';

@Controller('item-competences')
export class ItemCompetencesController {
  constructor(
    private readonly itemCompetencesService: ItemCompetencesService,
  ) {}

  @Post()
  @ApiResponse({
    status: 201,
    description: 'Create Item Competence',
    type: ItemCompetenceResponseDto,
  })
  @Permission({
    feature: Features.Competences,
    permissions: [Permissions.Competences.CREATE],
  })
  async create(
    @Body() body: ItemCompetenceDto,
    @CurrentUser() user: User,
  ): Promise<ItemCompetenceResponseDto> {
    const result = await this.itemCompetencesService.create(body, user);
    return this.itemCompetencesService.findOne({ id: result.id });
  }

  @Get()
  @UseInterceptors(CacheInterceptor)
  @CacheKey('item-competences:list')
  @ApiResponse({
    status: 200,
    description: 'List Item Competence',
    type: [ItemCompetenceResponseDto],
  })
  @Permission({
    feature: Features.Competences,
    permissions: [Permissions.Competences.LIST],
  })
  async findAll(
    @PaginationQuery({ limit: 10, required: true }) pagination: Pagination,
    @CurrentUser() user: User,
    @Query('sort', new ParseSortPipe()) sort?: string,
    @Query('competenceId', new IntDefaultValuePipe()) competenceId?: number,
  ): Promise<PaginatedServiceResponse<ItemCompetenceResponseDto>> {
    const queryParams: QueryParams = {
      pagination,
      orderBy: sort as Prisma.ItemCompetencesOrderByWithRelationInput,
    };
    return this.itemCompetencesService.findAll(
      (competenceId && {
        competenceId,
      }) ||
        {},
      user,
      queryParams,
    );
  }

  @Get(':id')
  @ApiResponse({
    status: 200,
    description: 'Item Competence by Id',
    type: ItemCompetenceResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'Item Competence not found!',
  })
  @Permission({
    feature: Features.Competences,
    permissions: [Permissions.Competences.LIST],
  })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<ItemCompetenceResponseDto> {
    const result = await this.itemCompetencesService.findOne({ id });
    if (!result) throw new NotFoundException('Item Competence not found!');
    return result;
  }

  @Patch(':id')
  @ApiResponse({
    status: 200,
    description: 'Update Item Competence by Id',
    type: ItemCompetenceResponseDto,
  })
  @Permission({
    feature: Features.Competences,
    permissions: [Permissions.Competences.UPDATE],
  })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: ItemCompetenceDto,
  ): Promise<ItemCompetenceResponseDto> {
    await this.itemCompetencesService.update({ id }, body);
    return this.itemCompetencesService.findOne({ id });
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission({
    feature: Features.Competences,
    permissions: [Permissions.Competences.DELETE],
  })
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.itemCompetencesService.delete({ id });
  }
}
