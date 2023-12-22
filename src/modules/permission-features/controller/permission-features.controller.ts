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
import { PermissionFeaturesService } from '../services/permission-features.service';
import { PermissionFeatureDto } from '../dto/permission-feature.dto';
import { Permission } from '../../../auth/decorators/permission.decorator';
import { ApiNoContentResponse } from '@nestjs/swagger';

@Controller('permission-features')
export class PermissionFeaturesController {
  constructor(
    private readonly permissionFeaturesService: PermissionFeaturesService,
  ) {}

  @Post()
  @Permission('permission-features:create')
  async create(@Body() body: PermissionFeatureDto) {
    return this.permissionFeaturesService.create(body);
  }

  @Get()
  @Permission('permission-features:list')
  async findAll() {
    return this.permissionFeaturesService.findAll({});
  }

  @Get(':id')
  @Permission('permission-features:list')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.permissionFeaturesService.findOne({ id });
  }

  @Patch(':id')
  @Permission('permission-features:update')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: PermissionFeatureDto,
  ) {
    return this.permissionFeaturesService.update({ id }, body);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission('permission-features:delete')
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.permissionFeaturesService.delete({ id });
  }
}
