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
import { Permissions, Features } from '@common/constants/permissions.constants';

@Controller('user-perfils')
export class UserPerfilsController {
  constructor(private readonly userPerfilsService: UserPerfilsService) {}

  @Post()
  @Permission({
    feature: Features.UserPerfils,
    permissions: [Permissions.UserPerfils.CREATE],
  })
  async create(@Body() body: UserPerfilDto, @CurrentUser() user: User) {
    return this.userPerfilsService.create(body, user);
  }

  @Get()
  @Permission({
    feature: Features.UserPerfils,
    permissions: [Permissions.UserPerfils.LIST],
  })
  async findAll(@CurrentUser() user: User) {
    return this.userPerfilsService.findAll(user);
  }

  @Get(':id')
  @ApiNotFoundResponse({
    description: 'User Perfil not found!',
  })
  @Permission({
    feature: Features.UserPerfils,
    permissions: [Permissions.UserPerfils.LIST],
  })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const result = await this.userPerfilsService.findOne({ id });
    if (!result) throw new NotFoundException('User Perfil not found!');
    return result;
  }

  @Patch(':id')
  @Permission({
    feature: Features.UserPerfils,
    permissions: [Permissions.UserPerfils.UPDATE],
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
    feature: Features.UserPerfils,
    permissions: [Permissions.UserPerfils.DELETE],
  })
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.userPerfilsService.delete({ id });
  }
}
