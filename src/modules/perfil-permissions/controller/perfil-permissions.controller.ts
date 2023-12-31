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
import { PerfilPermissionsService } from '../services/perfil-permissions.service';
import { CreatePerfilPermissionDto } from '../dto/create-perfil-permission.dto';
import { UpdatePerfilPermissionDto } from '../dto/update-perfil-permission.dto';
import { Permission } from '../../../auth/decorators/permission.decorator';
import { ApiNoContentResponse } from '@nestjs/swagger';

@Controller('perfil-permissions')
export class PerfilPermissionsController {
  constructor(
    private readonly perfilPermissionsService: PerfilPermissionsService,
  ) {}

  @Post()
  @Permission('perfil-permissions:create')
  async create(@Body() body: CreatePerfilPermissionDto) {
    const result = await this.perfilPermissionsService.create(body);
    return this.perfilPermissionsService.findOne({ id: result.id });
  }

  @Get()
  @Permission('perfil-permissions:list')
  async findAll(@Param('id', ParseIntPipe) id: number) {
    return this.perfilPermissionsService.findAll({ id });
  }

  @Get(':id')
  @Permission('perfil-permissions:list')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.perfilPermissionsService.findOne({ id });
  }

  @Patch(':id')
  @Permission('perfil-permissions:update')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdatePerfilPermissionDto[],
  ) {
    await this.perfilPermissionsService.update({ id }, body);
    return this.perfilPermissionsService.findOne({ id });
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission('perfil-permissions:delete')
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.perfilPermissionsService.delete({ id });
  }
}
