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
} from '@nestjs/common';
import { UsersService } from '../services/users.service';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import { Permission } from '../../../auth/decorators/permission.decorator';
import { CurrentUser } from '../../../auth/decorators/current-user.decorator';
import { User } from '../entities/user.entity';
import { ApiNoContentResponse } from '@nestjs/swagger';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @Permission('users:create')
  async create(@Body() body: CreateUserDto, @CurrentUser() user: User) {
    return this.usersService.create(body, user);
  }

  @Get()
  @Permission('users:list')
  async findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  @Permission('users:list')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.findOne({ id });
  }

  @Get(':id/permissions')
  @Permission('users:list')
  async getPermissionsByUserId(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.getPermissionsByUserId({ id });
  }

  @Patch(':id')
  @Permission('users:update')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateUserDto,
  ) {
    return this.usersService.update({ id }, body);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission('users:delete')
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.usersService.delete({ id });
  }
}
