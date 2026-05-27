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
import { ApplicationsService } from '../services/applications.service';
import { ApplicationDto, MoveStageDto } from '../dto/application.dto';
import { ApplicationResponseDto } from '../dto/applicationResponse.dto';
import { Pagination, PaginationResponse } from '@common/helpers/pagination';
import { PaginationQuery } from '@common/decorators/paginationQuery.decorator';
import { QueryParams } from '@common/interfaces/reusable';
import { ParseSortPipe } from '@common/pipes/sort.pipe';
import { Prisma } from '@prisma/client';
import { IntDefaultValuePipe } from '@common/pipes/int.pipe';

@Controller('applications')
export class ApplicationsController {
  constructor(private readonly applicationsService: ApplicationsService) {}

  @Post()
  @ApiResponse({ status: 201, type: ApplicationResponseDto })
  @Permission({ feature: Features.Applications, permissions: [Permissions.Applications.CREATE] })
  async create(
    @Body() body: ApplicationDto,
    @CurrentUser() user: User,
  ): Promise<ApplicationResponseDto> {
    const result = await this.applicationsService.create(body, user);
    return this.applicationsService.findOne({ id: result.id }, user);
  }

  @Get()
  @ApiResponse({ status: 200, type: [ApplicationResponseDto] })
  @Permission({ feature: Features.Applications, permissions: [Permissions.Applications.LIST] })
  async findAll(
    @PaginationQuery({ limit: 200, required: true }) pagination: Pagination,
    @CurrentUser() user: User,
    @Query('stageId', new IntDefaultValuePipe()) stageId?: number,
    @Query('status') status?: string,
    @Query('sort', new ParseSortPipe()) sort?: string,
  ): Promise<PaginationResponse<ApplicationResponseDto>> {
    const where: Prisma.ApplicationWhereInput = {
      ...(stageId ? { currentStageId: stageId } : {}),
      ...(status ? { status: status as any } : {}),
    };
    const queryParams: QueryParams = {
      pagination,
      orderBy: sort as Prisma.ApplicationOrderByWithRelationInput,
    };
    return this.applicationsService.findAll(where, user, queryParams);
  }

  @Get(':id')
  @ApiResponse({ status: 200, type: ApplicationResponseDto })
  @Permission({ feature: Features.Applications, permissions: [Permissions.Applications.LIST] })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: User,
  ): Promise<ApplicationResponseDto> {
    const result = await this.applicationsService.findOne({ id }, user);
    if (!result) throw new NotFoundException('Application not found');
    return result;
  }

  @Patch(':id')
  @ApiResponse({ status: 200, type: ApplicationResponseDto })
  @Permission({ feature: Features.Applications, permissions: [Permissions.Applications.UPDATE] })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: ApplicationDto,
    @CurrentUser() user: User,
  ): Promise<ApplicationResponseDto> {
    await this.applicationsService.update({ id }, body, user);
    return this.applicationsService.findOne({ id }, user);
  }

  @Patch(':id/stage')
  @ApiResponse({ status: 200, type: ApplicationResponseDto, description: 'Move application to a new hiring stage' })
  @Permission({ feature: Features.Applications, permissions: [Permissions.Applications.UPDATE] })
  async moveStage(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: MoveStageDto,
    @CurrentUser() user: User,
  ): Promise<ApplicationResponseDto> {
    return this.applicationsService.moveStage(id, body, user);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission({ feature: Features.Applications, permissions: [Permissions.Applications.DELETE] })
  async delete(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: User,
  ): Promise<void> {
    await this.applicationsService.delete({ id }, user);
  }
}
