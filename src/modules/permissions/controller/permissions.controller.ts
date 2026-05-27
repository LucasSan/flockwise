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
import { PermissionsService } from '../services/permissions.service';
import { PermissionDto } from '../dto/permission.dto';
import { Permission } from '../../../auth/decorators/permission.decorator';
import { Permissions, Features } from '@common/constants/permissions.constants';
import {
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiResponse,
} from '@nestjs/swagger';
import { PermissionResponseDto } from '../dto/permissionResponse.dto';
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

@Controller('permissions')
export class PermissionsController {
  constructor(private readonly permissionsService: PermissionsService) {}

  @Post()
  @ApiResponse({
    status: 201,
    description: 'Create Permission',
    type: PermissionResponseDto,
  })
  @Permission({
    feature: Features.Permissions,
    permissions: [Permissions.Permissions.CREATE],
  })
  async create(@Body() body: PermissionDto): Promise<PermissionResponseDto> {
    const result = await this.permissionsService.create(body);
    return this.permissionsService.findOne({ id: result.id });
  }

  @Get()
  @UseInterceptors(CacheInterceptor)
  @CacheKey('permissions:list')
  @ApiResponse({
    status: 200,
    description: 'List Permissions',
    type: [PermissionResponseDto],
  })
  @Permission({
    feature: Features.Permissions,
    permissions: [Permissions.Permissions.LIST],
  })
  async findAll(
    @CurrentUser() user: User,
    @Query('sort', new ParseSortPipe()) sort?: string,
  ): Promise<PaginatedServiceResponse<PermissionResponseDto>> {
    const queryParams: QueryParams = {
      orderBy: sort as Prisma.PermissionsOrderByWithRelationInput,
    };
    return this.permissionsService.findAll({}, queryParams, user);
  }

  @Get(':id')
  @ApiResponse({
    status: 200,
    description: 'Permission by Id',
    type: PermissionResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'Permission not found!',
  })
  @Permission({
    feature: Features.Permissions,
    permissions: [Permissions.Permissions.LIST],
  })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<PermissionResponseDto> {
    const result = await this.permissionsService.findOne({ id });
    if (!result) throw new NotFoundException('Permission not found!');
    return result;
  }

  @Patch(':id')
  @ApiResponse({
    status: 200,
    description: 'Update Permission by Id',
    type: PermissionResponseDto,
  })
  @Permission({
    feature: Features.Permissions,
    permissions: [Permissions.Permissions.UPDATE],
  })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: PermissionDto,
  ): Promise<PermissionResponseDto> {
    await this.permissionsService.update({ id }, body);
    return this.permissionsService.findOne({ id });
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission({
    feature: Features.Permissions,
    permissions: [Permissions.Permissions.DELETE],
  })
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.permissionsService.delete({ id });
  }
}
