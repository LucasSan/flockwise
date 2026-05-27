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
  Query,
} from '@nestjs/common';
import { PerfilPermissionsService } from '../services/perfil-permissions.service';
import { CreatePerfilPermissionDto } from '../dto/create-perfil-permission.dto';
import { UpdatePerfilPermissionDto } from '../dto/update-perfil-permission.dto';
import { Permission } from '../../../auth/decorators/permission.decorator';
import { Permissions, Features } from '@common/constants/permissions.constants';
import { ApiNoContentResponse } from '@nestjs/swagger';
import { ParseSortPipe } from '@common/pipes/sort.pipe';
import { QueryParams } from '@common/interfaces/reusable';
import { Prisma } from '@prisma/client';
import { CurrentUser } from '@auth/decorators/current-user.decorator';
import { User } from '@modules/users/entities/user.entity';

@Controller('perfil-permissions')
export class PerfilPermissionsController {
  constructor(
    private readonly perfilPermissionsService: PerfilPermissionsService,
  ) {}

  @Post()
  @Permission({
    feature: Features.PerfilPermissions,
    permissions: [Permissions.PerfilPermissions.CREATE],
  })
  async create(
    @Body() body: CreatePerfilPermissionDto,
    @CurrentUser() user: User,
  ) {
    await this.perfilPermissionsService.create(body, user);
    return this.perfilPermissionsService.findAll({});
  }

  @Get()
  @Permission({
    feature: Features.PerfilPermissions,
    permissions: [Permissions.PerfilPermissions.LIST],
  })
  async findAll(
    @Query('id', ParseIntPipe) id: number,
    @Query('sort', new ParseSortPipe()) sort?: string,
  ) {
    const queryParams: QueryParams = {
      orderBy: sort as Prisma.PerfilPermissionsOrderByWithRelationInput,
    };
    const result = await this.perfilPermissionsService.findAll(
      { id },
      queryParams,
    );
    return {
      data: result,
      total: result.length,
    };
  }

  @Get(':id')
  @Permission({
    feature: Features.PerfilPermissions,
    permissions: [Permissions.PerfilPermissions.LIST],
  })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.perfilPermissionsService.findOne({ id });
  }

  @Patch(':perfilId')
  @Permission({
    feature: Features.PerfilPermissions,
    permissions: [Permissions.PerfilPermissions.UPDATE],
  })
  async update(
    @Param('perfilId', ParseIntPipe) perfilId: number,
    @Body() body: UpdatePerfilPermissionDto,
  ) {
    await this.perfilPermissionsService.update({ perfilId }, body);
    return this.perfilPermissionsService.findAll({ perfilId });
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission({
    feature: Features.PerfilPermissions,
    permissions: [Permissions.PerfilPermissions.DELETE],
  })
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.perfilPermissionsService.delete({ id });
  }
}
