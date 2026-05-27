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
import { CurrentUser } from '../../../auth/decorators/current-user.decorator';
import { Permission } from '../../../auth/decorators/permission.decorator';
import { Permissions, Features } from '@common/constants/permissions.constants';
import { User } from '../../users/entities/user.entity';
import { DepartmentsService } from '../services/departments.service';
import { DepartmentDto } from '../dto/department.dto';
import {
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiResponse,
} from '@nestjs/swagger';
import { DepartmentResponseDto } from '../dto/departmentResponse.dto';
import { Pagination, PaginationResponse } from '@common/helpers/pagination';
import { PaginationQuery } from '@common/decorators/paginationQuery.decorator';
import { QueryParams } from '@common/interfaces/reusable';
import { ParseSortPipe } from '@common/pipes/sort.pipe';
import { Prisma } from '@prisma/client';
import { CacheInterceptor } from 'src/interceptors/cache.interceptor';
import { CacheKey } from '@common/decorators/cache.decorator';

@Controller('departments')
export class DepartmentsController {
  constructor(private readonly departmentsService: DepartmentsService) {}

  @Post()
  @ApiResponse({
    status: 201,
    description: 'Create Department',
    type: DepartmentResponseDto,
  })
  @Permission({
    feature: Features.Departments,
    permissions: [Permissions.Departments.CREATE],
  })
  async create(@Body() body: DepartmentDto, @CurrentUser() user: User) {
    const result = await this.departmentsService.create(body, user);
    return this.departmentsService.findOne({ id: result.id }, user);
  }

  @Get()
  @UseInterceptors(CacheInterceptor)
  @CacheKey('departments:list')
  @ApiResponse({
    status: 200,
    description: 'List of Departments',
    type: [DepartmentResponseDto],
  })
  @Permission({
    feature: Features.Departments,
    permissions: [Permissions.Departments.LIST],
  })
  async findAll(
    @PaginationQuery({ limit: 10, required: true }) pagination: Pagination,
    @CurrentUser() user: User,
    @Query('sort', new ParseSortPipe()) sort?: string,
  ): Promise<PaginationResponse<DepartmentResponseDto>> {
    const queryParams: QueryParams = {
      pagination,
      orderBy: sort as Prisma.DepartmentOrderByWithRelationInput,
    };
    return this.departmentsService.findAll({}, user, queryParams);
  }

  @Get(':id')
  @ApiResponse({
    status: 200,
    description: 'Department by Id',
    type: DepartmentResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'Department not found!',
  })
  @Permission({
    feature: Features.Departments,
    permissions: [Permissions.Departments.LIST],
  })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: User,
  ): Promise<DepartmentResponseDto> {
    const result = await this.departmentsService.findOne({ id }, user);
    if (!result) throw new NotFoundException('Department not found!');
    return result;
  }

  @Patch(':id')
  @ApiResponse({
    status: 200,
    description: 'Update Department by Id',
    type: DepartmentResponseDto,
  })
  @Permission({
    feature: Features.Departments,
    permissions: [Permissions.Departments.UPDATE],
  })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: DepartmentDto,
    @CurrentUser() user: User,
  ): Promise<DepartmentResponseDto> {
    await this.departmentsService.update({ id }, body, user);
    return this.departmentsService.findOne({ id }, user);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission({
    feature: Features.Departments,
    permissions: [Permissions.Departments.DELETE],
  })
  async delete(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: User,
  ): Promise<void> {
    await this.departmentsService.delete({ id }, user);
  }
}
