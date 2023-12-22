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
import { ItemCompetencesService } from '../services/item-competences.service';
import { ItemCompetenceDto } from '../dto/item-competence.dto';
import { Permission } from '../../../auth/decorators/permission.decorator';
import { ApiNoContentResponse } from '@nestjs/swagger';

@Controller('item-competences')
export class ItemCompetencesController {
  constructor(
    private readonly itemCompetencesService: ItemCompetencesService,
  ) {}

  @Post()
  @Permission('competences:create')
  async create(@Body() body: ItemCompetenceDto) {
    return this.itemCompetencesService.create(body);
  }

  @Get()
  @Permission('competences:list')
  async findAll() {
    return this.itemCompetencesService.findAll({});
  }

  @Get(':id')
  @Permission('competences:list')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.itemCompetencesService.findOne({ id });
  }

  @Patch(':id')
  @Permission('competences:update')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: ItemCompetenceDto,
  ) {
    return this.itemCompetencesService.update({ id }, body);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission('competences:delete')
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.itemCompetencesService.delete({ id });
  }
}
