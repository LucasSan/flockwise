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
} from '@nestjs/common';
import { UsersService } from '../services/users.service';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import { Permission } from '../../../auth/decorators/permission.decorator';
import { CurrentUser } from '../../../auth/decorators/current-user.decorator';
import { User } from '../entities/user.entity';
import {
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiResponse,
} from '@nestjs/swagger';
import { UserResponseDto } from '../dto/userResponse.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @ApiResponse({
    status: 201,
    description: 'Create User',
    type: UserResponseDto,
  })
  @Permission('users:create')
  async create(
    @Body() body: CreateUserDto,
    @CurrentUser() user: User,
  ): Promise<UserResponseDto> {
    const result = await this.usersService.create(body, user);
    return this.usersService.findOne({ id: result.id });
  }

  @Get()
  @ApiResponse({
    status: 200,
    description: 'List Users',
    type: [UserResponseDto],
  })
  @Permission('users:list')
  async findAll(): Promise<Array<UserResponseDto>> {
    return this.usersService.findAll();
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
  @Permission('users:list')
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<UserResponseDto> {
    const result = await this.usersService.findOne({ id });
    if (!result) throw new NotFoundException('User not found!');
    return result;
  }

  @Get(':id/permissions')
  @Permission('users:list')
  async getPermissionsByUserId(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.getPermissionsByUserId({ id });
  }

  @Patch(':id')
  @ApiResponse({
    status: 200,
    description: 'Update User by Id',
    type: UserResponseDto,
  })
  @Permission('users:update')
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
  @Permission('users:delete')
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.usersService.delete({ id });
  }
}
