import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { PermissionsService } from '../services/permissions.service';
import { PermissionDto } from '../dto/permission.dto';
import { Permission } from '../../../auth/decorators/permission.decorator';

@Controller('permissions')
export class PermissionsController {
  constructor(private readonly permissionsService: PermissionsService) {}

  @Post()
  @Permission('permissions:create')
  async create(@Body() body: PermissionDto) {
    return this.permissionsService.create(body);
  }

  @Get()
  @Permission('permissions:list')
  async findAll() {
    return this.permissionsService.findAll({});
  }

  @Get(':id')
  @Permission('permissions:list')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.permissionsService.findOne({ id });
  }

  @Patch(':id')
  @Permission('permissions:update')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: PermissionDto,
  ) {
    return this.permissionsService.update({ id }, body);
  }

  @Delete(':id')
  @Permission('permissions:delete')
  async delete(@Param('id', ParseIntPipe) id: number) {
    await this.permissionsService.delete({ id });
  }
}
