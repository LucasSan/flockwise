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

@Controller('perfil-permissions')
export class PerfilPermissionsController {
  constructor(
    private readonly perfilPermissionsService: PerfilPermissionsService,
  ) {}

  @Post()
  create(@Body() createPerfilPermissionDto: CreatePerfilPermissionDto) {
    return this.perfilPermissionsService.create(createPerfilPermissionDto);
  }

  @Get()
  findAll() {
    return this.perfilPermissionsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.perfilPermissionsService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updatePerfilPermissionDto: UpdatePerfilPermissionDto,
  ) {
    return this.perfilPermissionsService.update(+id, updatePerfilPermissionDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.perfilPermissionsService.remove(+id);
  }
}
