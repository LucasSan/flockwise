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
import { FeaturesService } from '../services/features.service';
import { FeatureDto } from '../dto/feature.dto';
import { Permission } from '../../../auth/decorators/permission.decorator';
import { ApiNoContentResponse } from '@nestjs/swagger';

@Controller('features')
export class FeaturesController {
  constructor(private readonly featuresService: FeaturesService) {}

  @Post()
  @Permission('features:create')
  async create(@Body() body: FeatureDto) {
    return this.featuresService.create(body);
  }

  @Get()
  @Permission('features:list')
  async findAll() {
    return this.featuresService.findAll({});
  }

  @Get(':id')
  @Permission('features:list')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.featuresService.findOne({ id });
  }

  @Patch(':id')
  @Permission('features:update')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: FeatureDto,
  ) {
    return this.featuresService.update({ id }, body);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission('features:delete')
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.featuresService.delete({ id });
  }
}
