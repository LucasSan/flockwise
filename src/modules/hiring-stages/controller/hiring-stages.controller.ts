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
import { ApiNoContentResponse, ApiResponse } from '@nestjs/swagger';
import { CurrentUser } from '@auth/decorators/current-user.decorator';
import { Permission } from '@auth/decorators/permission.decorator';
import { Features, Permissions } from '@common/constants/permissions.constants';
import { User } from '@modules/users/entities/user.entity';
import { HiringStagesService } from '../services/hiring-stages.service';
import { HiringStageDto } from '../dto/hiring-stage.dto';
import { HiringStageResponseDto } from '../dto/hiring-stageResponse.dto';
import { Pagination, PaginationResponse } from '@common/helpers/pagination';
import { PaginationQuery } from '@common/decorators/paginationQuery.decorator';
import { QueryParams } from '@common/interfaces/reusable';
import { ParseSortPipe } from '@common/pipes/sort.pipe';
import { Prisma } from '@prisma/client';

@Controller('hiring-stages')
export class HiringStagesController {
  constructor(private readonly hiringStagesService: HiringStagesService) {}

  @Post()
  @ApiResponse({ status: 201, type: HiringStageResponseDto })
  @Permission({ feature: Features.HiringStages, permissions: [Permissions.HiringStages.CREATE] })
  async create(
    @Body() body: HiringStageDto,
    @CurrentUser() user: User,
  ): Promise<HiringStageResponseDto> {
    const result = await this.hiringStagesService.create(body, user);
    return this.hiringStagesService.findOne({ id: result.id }, user);
  }

  @Get()
  @ApiResponse({ status: 200, type: [HiringStageResponseDto] })
  @Permission({ feature: Features.HiringStages, permissions: [Permissions.HiringStages.LIST] })
  async findAll(
    @PaginationQuery({ limit: 50, required: false }) pagination: Pagination,
    @CurrentUser() user: User,
    @Query('sort', new ParseSortPipe()) sort?: string,
  ): Promise<PaginationResponse<HiringStageResponseDto>> {
    const queryParams: QueryParams = {
      pagination,
      orderBy: sort as Prisma.HiringStageOrderByWithRelationInput,
    };
    return this.hiringStagesService.findAll({}, user, queryParams);
  }

  @Get(':id')
  @ApiResponse({ status: 200, type: HiringStageResponseDto })
  @Permission({ feature: Features.HiringStages, permissions: [Permissions.HiringStages.LIST] })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: User,
  ): Promise<HiringStageResponseDto> {
    const result = await this.hiringStagesService.findOne({ id }, user);
    if (!result) throw new NotFoundException('Hiring stage not found');
    return result;
  }

  @Patch(':id')
  @ApiResponse({ status: 200, type: HiringStageResponseDto })
  @Permission({ feature: Features.HiringStages, permissions: [Permissions.HiringStages.UPDATE] })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: HiringStageDto,
    @CurrentUser() user: User,
  ): Promise<HiringStageResponseDto> {
    await this.hiringStagesService.update({ id }, body, user);
    return this.hiringStagesService.findOne({ id }, user);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission({ feature: Features.HiringStages, permissions: [Permissions.HiringStages.DELETE] })
  async delete(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: User,
  ): Promise<void> {
    await this.hiringStagesService.delete({ id }, user);
  }
}
