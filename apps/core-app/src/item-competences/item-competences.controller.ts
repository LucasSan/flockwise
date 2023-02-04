import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { ItemCompetencesService } from './item-competences.service';
import { CreateItemCompetenceDto } from './dto/create-item-competence.dto';
import { UpdateItemCompetenceDto } from './dto/update-item-competence.dto';

@Controller('item-competences')
export class ItemCompetencesController {
  constructor(
    private readonly itemCompetencesService: ItemCompetencesService,
  ) {}

  @Post()
  create(@Body() createItemCompetenceDto: CreateItemCompetenceDto) {
    return this.itemCompetencesService.create(createItemCompetenceDto);
  }

  @Get()
  findAll() {
    return this.itemCompetencesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.itemCompetencesService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateItemCompetenceDto: UpdateItemCompetenceDto,
  ) {
    return this.itemCompetencesService.update(+id, updateItemCompetenceDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.itemCompetencesService.remove(+id);
  }
}
