import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Permission } from '../../auth/decorators/permission.decorator';
import { CurrentUser } from '../../auth/decorators/current-user.decorator';
import { User } from './entities/user.entity';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @Permission('users:create')
  create(@Body() createUserDto: CreateUserDto, @CurrentUser() user: User) {
    createUserDto.organizationId = user.organizationId;
    return this.usersService.create(createUserDto);
  }

  @Get()
  @Permission('users:list')
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  @Permission('users:list')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(+id);
  }

  @Get(':id/permissions')
  @Permission('users:list')
  getPermissionsByUserId(@Param('id') id: string) {
    return this.usersService.getPermissionsByUserId(+id);
  }

  @Patch(':id')
  @Permission('users:update')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(+id, updateUserDto);
  }

  @Delete(':id')
  @Permission('users:delete')
  remove(@Param('id') id: string) {
    return this.usersService.remove(+id);
  }
}
