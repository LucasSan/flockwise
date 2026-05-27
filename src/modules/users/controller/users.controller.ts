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
import { UsersService } from '../services/users.service';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import { Permission } from '../../../auth/decorators/permission.decorator';
import { Permissions, Features } from '@common/constants/permissions.constants';
import { CurrentUser } from '../../../auth/decorators/current-user.decorator';
import { AllowFirstLogin } from '../../../auth/decorators/allow-first-login.decorator';
import { User } from '../entities/user.entity';
import {
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiResponse,
} from '@nestjs/swagger';
import { UserResponseDto } from '../dto/userResponse.dto';
import { QueryParams } from '@common/interfaces/reusable';
import { Pagination } from '@common/helpers/pagination';
import { PaginationQuery } from '@common/decorators/paginationQuery.decorator';
import { ParseSortPipe } from '@common/pipes/sort.pipe';
import { Prisma } from '@prisma/client';
import { ChangePasswordDto } from '../dto/change-password.dto';
import { IntDefaultValuePipe } from '@common/pipes/int.pipe';
import { CacheInterceptor } from 'src/interceptors/cache.interceptor';
import { CacheKey } from '@common/decorators/cache.decorator';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @ApiResponse({
    status: 201,
    description: 'Create User',
    type: UserResponseDto,
  })
  @Permission({
    feature: Features.Users,
    permissions: [Permissions.Users.CREATE],
  })
  async create(
    @Body() body: CreateUserDto,
    @CurrentUser() user: User,
  ): Promise<UserResponseDto> {
    const result = await this.usersService.create(body, user);
    return this.usersService.findOne({ id: result.id });
  }

  @Get()
  @UseInterceptors(CacheInterceptor)
  @CacheKey('users:list')
  @ApiResponse({
    status: 200,
    description: 'List Users',
    type: [UserResponseDto],
  })
  @Permission({
    feature: Features.Users,
    permissions: [Permissions.Users.LIST],
  })
  async findAll(
    @PaginationQuery({ limit: 10, required: true }) pagination: Pagination,
    @CurrentUser() user: User,
    @Query('sort', new ParseSortPipe()) sort?: string,
    @Query('evaluationCycleId', new IntDefaultValuePipe())
    evaluationCycleId?: number,
  ) {
    const queryParams: QueryParams = {
      pagination,
      orderBy: sort as Prisma.UserOrderByWithRelationInput,
      evaluationCycleId,
    };
    return this.usersService.findAll(user, queryParams);
  }

  @Get('stats/all')
  @Permission({
    feature: Features.Users,
    permissions: [Permissions.Users.LIST],
  })
  async getStats(
    @PaginationQuery({ limit: 10, required: true }) pagination: Pagination,
    @CurrentUser() user: User,
    @Query('sort', new ParseSortPipe()) sort?: string,
  ) {
    const queryParams: QueryParams = {
      pagination,
      orderBy: sort as Prisma.UserOrderByWithRelationInput,
      organizationId: user.organizationId,
    };
    return this.usersService.getStats(user, queryParams);
  }

  @Get(':id')
  @ApiResponse({
    status: 200,
    description: 'User by Id',
    type: UserResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'User not found!',
  })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: User,
  ): Promise<UserResponseDto> {
    const result = await this.usersService.findOne({ id }, user);
    if (!result) throw new NotFoundException('User not found!');
    return result;
  }

  @Get(':id/permissions')
  @Permission({
    feature: Features.Users,
    permissions: [Permissions.Users.LIST],
  })
  async getPermissionsByUserId(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.getPermissionsByUserId({ id });
  }

  @Patch(':id')
  @ApiResponse({
    status: 200,
    description: 'Update User by Id',
    type: UserResponseDto,
  })
  @Permission({
    feature: Features.Users,
    permissions: [Permissions.Users.UPDATE],
  })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateUserDto,
  ): Promise<UserResponseDto> {
    await this.usersService.update({ id }, body);
    return this.usersService.findOne({ id });
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission({
    feature: Features.Users,
    permissions: [Permissions.Users.DELETE],
  })
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.usersService.delete({ id });
  }

  @Patch()
  @HttpCode(204)
  @ApiNoContentResponse()
  @AllowFirstLogin()
  async changePassword(
    @Body() body: ChangePasswordDto,
    @CurrentUser() user: User,
  ) {
    if (!body.password || body.password.length < 8) {
      throw new Error('Password must be at least 8 characters long');
    }
    if (body.password !== body.confirmPassword) {
      throw new Error('Passwords do not match');
    }
    await this.usersService.updatePassword(body, user);
  }
}
