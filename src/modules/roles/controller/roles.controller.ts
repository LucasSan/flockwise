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
import { RolesService } from '../services/roles.service';
import { RoleDto } from '../dto/role.dto';
import { User } from '../../users/entities/user.entity';
import { CurrentUser } from '../../../auth/decorators/current-user.decorator';
import { Permission } from '../../../auth/decorators/permission.decorator';
import { ApiNoContentResponse } from '@nestjs/swagger';

@Controller('roles')
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  @Post()
  @Permission('roles:create')
  async create(@Body() body: RoleDto) {
    return this.rolesService.create(body);
  }

  @Get()
  @Permission('roles:list')
  async findAll(@CurrentUser() user: User) {
    return this.rolesService.findAll(user);
  }

  @Get(':id')
  @Permission('roles:list')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.rolesService.findOne({ id });
  }

  @Patch(':id')
  @Permission('roles:update')
  async update(@Param('id', ParseIntPipe) id: number, @Body() body: RoleDto) {
    return this.rolesService.update({ id }, body);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission('roles:delete')
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.rolesService.delete({ id });
  }

  @Get(':id/competences')
  @Permission('roles:list')
  async findCompetencesByRole(@Param('id', ParseIntPipe) id: number) {
    return this.rolesService.findCompetencesByRole({ id });
  }
}
