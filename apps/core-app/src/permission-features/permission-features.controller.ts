import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { PermissionFeaturesService } from './permission-features.service';
import { CreatePermissionFeatureDto } from './dto/create-permission-feature.dto';
import { UpdatePermissionFeatureDto } from './dto/update-permission-feature.dto';

@Controller('permission-features')
export class PermissionFeaturesController {
  constructor(
    private readonly permissionFeaturesService: PermissionFeaturesService,
  ) {}

  @Post()
  create(@Body() createPermissionFeatureDto: CreatePermissionFeatureDto) {
    return this.permissionFeaturesService.create(createPermissionFeatureDto);
  }

  @Get()
  findAll() {
    return this.permissionFeaturesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.permissionFeaturesService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updatePermissionFeatureDto: UpdatePermissionFeatureDto,
  ) {
    return this.permissionFeaturesService.update(
      +id,
      updatePermissionFeatureDto,
    );
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.permissionFeaturesService.remove(+id);
  }
}
