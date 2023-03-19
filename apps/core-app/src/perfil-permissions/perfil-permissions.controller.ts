import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { PerfilPermissionsService } from './perfil-permissions.service';
import { CreatePerfilPermissionDto } from './dto/create-perfil-permission.dto';
import { UpdatePerfilPermissionDto } from './dto/update-perfil-permission.dto';
import { Permission } from '../auth/decorators/permission.decorator';

@Controller('perfil-permissions')
export class PerfilPermissionsController {
  constructor(
    private readonly perfilPermissionsService: PerfilPermissionsService,
  ) {}

  @Post()
  @Permission('perfil-permissions:create')
  create(@Body() createPerfilPermissionDto: CreatePerfilPermissionDto) {
    return this.perfilPermissionsService.create(createPerfilPermissionDto);
  }

  @Get()
  @Permission('perfil-permissions:list')
  findAll(@Param('id') id: string) {
    return this.perfilPermissionsService.findAll(+id);
  }

  @Get(':id')
  @Permission('perfil-permissions:list')
  findOne(@Param('id') id: string) {
    return this.perfilPermissionsService.findOne(+id);
  }

  @Patch(':id')
  @Permission('perfil-permissions:update')
  update(
    @Param('id') id: string,
    @Body() updatePerfilPermissionDto: UpdatePerfilPermissionDto[],
  ) {
    return this.perfilPermissionsService.update(+id, updatePerfilPermissionDto);
  }

  @Delete(':id')
  @Permission('perfil-permissions:delete')
  remove(@Param('id') id: string) {
    return this.perfilPermissionsService.remove(+id);
  }
}
