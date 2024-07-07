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
import { UserPerfilsService } from '../services/user-perfils.service';
import { UserPerfilDto } from '../dto/user-perfil.dto';
import { CurrentUser } from '@auth/decorators/current-user.decorator';
import { User } from '@modules/users/entities/user.entity';
import { ApiNoContentResponse, ApiNotFoundResponse } from '@nestjs/swagger';
import { Permission } from '@auth/decorators/permission.decorator';

@Controller('user-perfils')
export class UserPerfilsController {
  constructor(private readonly userPerfilsService: UserPerfilsService) {}

  @Post()
  @Permission({
    feature: 'User Perfils',
    permissions: ['user-perfils:create'],
  })
  async create(@Body() body: UserPerfilDto, @CurrentUser() user: User) {
    return this.userPerfilsService.create(body, user);
  }

  @Get()
  @Permission({
    feature: 'User Perfils',
    permissions: ['user-perfils:list'],
  })
  async findAll(@CurrentUser() user: User) {
    return this.userPerfilsService.findAll(user);
  }

  @Get(':id')
  @ApiNotFoundResponse({
    description: 'User Perfil not found!',
  })
  @Permission({
    feature: 'User Perfils',
    permissions: ['user-perfils:list'],
  })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const result = await this.userPerfilsService.findOne({ id });
    if (!result) throw new NotFoundException('User Perfil not found!');
    return result;
  }

  @Patch(':id')
  @Permission({
    feature: 'User Perfils',
    permissions: ['user-perfils:update'],
  })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UserPerfilDto,
  ) {
    await this.userPerfilsService.update({ id }, body);
    return this.userPerfilsService.findOne({ id });
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission({
    feature: 'User Perfils',
    permissions: ['user-perfils:delete'],
  })
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.userPerfilsService.delete({ id });
  }
}
