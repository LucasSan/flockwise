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
import { DevelopmentPlanService } from '../services/development-plan.service';
import { DevelopmentPlanDto } from '../dto/development-plan.dto';
import { Permission } from '../../../auth/decorators/permission.decorator';
import { Permissions, Features } from '@common/constants/permissions.constants';
import {
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiResponse,
} from '@nestjs/swagger';
import { DevelopmentPlanResponseDto } from '../dto/development-planResponse.dto';
import { Pagination } from '@common/helpers/pagination';
import { PaginationQuery } from '@common/decorators/paginationQuery.decorator';
import { ParseSortPipe } from '@common/pipes/sort.pipe';
import {
  PaginatedServiceResponse,
  QueryParams,
} from '@common/interfaces/reusable';
import { Prisma } from '@prisma/client';
import { CurrentUser } from '@auth/decorators/current-user.decorator';
import { User } from '@modules/users/entities/user.entity';
import { CacheInterceptor } from 'src/interceptors/cache.interceptor';
import { CacheKey } from '@common/decorators/cache.decorator';

@Controller('idps')
export class DevelopmentPlanController {
  constructor(
    private readonly developmentPlanService: DevelopmentPlanService,
  ) {}

  @Get(':id/approve')
  @ApiResponse({
    status: 200,
    description: 'Approve Individual Development Plan by Id',
    type: DevelopmentPlanResponseDto,
  })
  @Permission({
    feature: Features.DevelopmentPlans,
    permissions: [Permissions.DevelopmentPlans.CREATE],
  })
  async approveDevelopmentPlan(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<DevelopmentPlanResponseDto> {
    await this.developmentPlanService.approveDevelopmentPlan({ id });
    return this.developmentPlanService.findOne({ id });
  }

  @Post()
  @ApiResponse({
    status: 201,
    description: 'Create Individual Development Plan',
    type: DevelopmentPlanResponseDto,
  })
  @Permission({
    feature: Features.DevelopmentPlans,
    permissions: [Permissions.DevelopmentPlans.CREATE],
  })
  async create(
    @Body() body: DevelopmentPlanDto,
    @CurrentUser() user: User,
  ): Promise<DevelopmentPlanResponseDto> {
    const result = await this.developmentPlanService.create(body, user);
    return this.developmentPlanService.findOne({ id: result.id });
  }

  @Get()
  @UseInterceptors(CacheInterceptor)
  @CacheKey('development-plans:list')
  @ApiResponse({
    status: 200,
    description: 'List Individual Development Plan',
    type: [DevelopmentPlanResponseDto],
  })
  @Permission({
    feature: Features.DevelopmentPlans,
    permissions: [Permissions.DevelopmentPlans.LIST],
  })
  async findAll(
    @PaginationQuery({ limit: 10, required: true }) pagination: Pagination,
    @CurrentUser() user: User,
    @Query('sort', new ParseSortPipe()) sort?: string,
  ): Promise<PaginatedServiceResponse<DevelopmentPlanResponseDto>> {
    const queryParams: QueryParams = {
      pagination,
      orderBy: sort as Prisma.UserIDPOrderByWithRelationInput,
    };
    return this.developmentPlanService.findAll(
      { userId: user.id },
      queryParams,
    );
  }

  @Get(':id')
  @ApiResponse({
    status: 200,
    description: 'Individual Development Plan by Id',
    type: DevelopmentPlanResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'Individual Development Plan not found!',
  })
  @Permission({
    feature: Features.DevelopmentPlans,
    permissions: [Permissions.DevelopmentPlans.LIST],
  })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<DevelopmentPlanResponseDto> {
    const result = await this.developmentPlanService.findOne({ id });
    if (!result)
      throw new NotFoundException('Individual Development Plan not found');
    return result;
  }

  @Patch(':id')
  @ApiResponse({
    status: 200,
    description: 'Update Individual Development Plan by Id',
    type: DevelopmentPlanResponseDto,
  })
  @Permission({
    feature: Features.DevelopmentPlans,
    permissions: [Permissions.DevelopmentPlans.UPDATE],
  })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: DevelopmentPlanDto,
  ): Promise<DevelopmentPlanResponseDto> {
    await this.developmentPlanService.update({ id }, body);
    return this.developmentPlanService.findOne({ id });
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission({
    feature: Features.DevelopmentPlans,
    permissions: [Permissions.DevelopmentPlans.DELETE],
  })
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.developmentPlanService.delete({ id });
  }
}
