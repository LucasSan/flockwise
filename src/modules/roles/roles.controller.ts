import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { RolesService } from './roles.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { User } from '../users/entities/user.entity';
import { CurrentUser } from '../../auth/decorators/current-user.decorator';
import { Permission } from '../../auth/decorators/permission.decorator';

@Controller('roles')
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  @Post()
  @Permission('roles:create')
  create(@Body() createUserDto: CreateRoleDto) {
    return this.rolesService.create(createUserDto);
  }

  @Get()
  @Permission('roles:list')
  findAll(@CurrentUser() user: User) {
    return this.rolesService.findAll(user);
  }

  @Get(':id')
  @Permission('roles:list')
  findOne(@Param('id') id: string) {
    return this.rolesService.findOne(+id);
  }

  @Patch(':id')
  @Permission('roles:update')
  update(@Param('id') id: string, @Body() updateRoleDto: UpdateRoleDto) {
    return this.rolesService.update(+id, updateRoleDto);
  }

  @Delete(':id')
  @Permission('roles:delete')
  remove(@Param('id') id: string) {
    return this.rolesService.remove(+id);
  }

  @Get(':id/competences')
  @Permission('roles:list')
  findCompetencesByRole(@Param('id') id: string) {
    return this.rolesService.findCompetencesByRole(+id);
  }
}
