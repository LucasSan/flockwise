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
  UseInterceptors,
} from '@nestjs/common';
import { Permission } from '@auth/decorators/permission.decorator';
import { Permissions, Features } from '@common/constants/permissions.constants';
import { CompetencesService } from '../services/competences.service';
import { CompetenceDto } from '../dto/competence.dto';
import { CompetenceResponseDto } from '../dto/competenceReponse.dto';
import {
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiResponse,
} from '@nestjs/swagger';
import { PaginationQuery } from '@common/decorators/paginationQuery.decorator';
import { Pagination, PaginationResponse } from '@common/helpers/pagination';
import { ParseSortPipe } from '@common/pipes/sort.pipe';
import { QueryParams } from '@common/interfaces/reusable';
import { Prisma } from '@prisma/client';
import { User } from '@modules/users/entities/user.entity';
import { CurrentUser } from '@auth/decorators/current-user.decorator';
import { CacheInterceptor } from 'src/interceptors/cache.interceptor';
import { CacheKey } from '@common/decorators/cache.decorator';

@Controller('competences')
export class CompetencesController {
  constructor(private readonly competencesService: CompetencesService) {}

  @Post()
  @ApiResponse({
    status: 201,
    description: 'Create Competence',
    type: CompetenceResponseDto,
  })
  @Permission({
    feature: Features.Competences,
    permissions: [Permissions.Competences.CREATE],
  })
  async create(
    @Body() body: CompetenceDto,
    @CurrentUser() user: User,
  ): Promise<CompetenceResponseDto> {
    const result = await this.competencesService.create(body, user);
    return this.competencesService.findOne({ id: result.id });
  }

  @Get()
  @UseInterceptors(CacheInterceptor)
  @CacheKey('competences:list')
  @ApiResponse({
    status: 200,
    description: 'List of Competences',
    type: [CompetenceResponseDto],
  })
  @Permission({
    feature: Features.Competences,
    permissions: [Permissions.Competences.LIST],
  })
  async findAll(
    @PaginationQuery({ limit: 10, required: true }) pagination: Pagination,
    @CurrentUser() user: User,
    @Query('sort', new ParseSortPipe()) sort?: string,
    @Query('roleId') roleId?: number,
  ): Promise<PaginationResponse<CompetenceResponseDto>> {
    const queryParams: QueryParams = {
      pagination,
      orderBy: sort as Prisma.CompetencesOrderByWithRelationInput,
    };
    const where: Prisma.CompetencesWhereInput =
      (roleId && {
        rolesCompetence: {
          some: {
            roleId: roleId,
          },
        },
      }) ||
      {};
    return this.competencesService.findAll(where, user, queryParams);
  }

  @Get(':id')
  @ApiResponse({
    status: 200,
    description: 'Competence by Id',
    type: CompetenceResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'Competence not found!',
  })
  @Permission({
    feature: Features.Competences,
    permissions: [Permissions.Competences.LIST],
  })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<CompetenceResponseDto> {
    const result = await this.competencesService.findOne({ id });
    if (!result) throw new NotFoundException('Competence not found!');
    return result;
  }

  @Patch(':id')
  @ApiResponse({
    status: 200,
    description: 'Update Competence by Id',
    type: CompetenceResponseDto,
  })
  @Permission({
    feature: Features.Competences,
    permissions: [Permissions.Competences.UPDATE],
  })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: CompetenceDto,
  ): Promise<CompetenceResponseDto> {
    await this.competencesService.update({ id }, body);
    return this.competencesService.findOne({ id });
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission({
    feature: Features.Competences,
    permissions: [Permissions.Competences.DELETE],
  })
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.competencesService.delete({ id });
  }
}
