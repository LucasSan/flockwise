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
import { Permission } from '../auth/decorators/permission.decorator';

@Controller('permission-features')
export class PermissionFeaturesController {
  constructor(
    private readonly permissionFeaturesService: PermissionFeaturesService,
  ) {}

  @Post()
  @Permission('permission-features:create')
  create(@Body() createPermissionFeatureDto: CreatePermissionFeatureDto) {
    return this.permissionFeaturesService.create(createPermissionFeatureDto);
  }

  @Get()
  @Permission('permission-features:list')
  findAll() {
    return this.permissionFeaturesService.findAll();
  }

  @Get(':id')
  @Permission('permission-features:list')
  findOne(@Param('id') id: string) {
    return this.permissionFeaturesService.findOne(+id);
  }

  @Patch(':id')
  @Permission('permission-features:update')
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
  @Permission('permission-features:delete')
  remove(@Param('id') id: string) {
    return this.permissionFeaturesService.remove(+id);
  }
}
