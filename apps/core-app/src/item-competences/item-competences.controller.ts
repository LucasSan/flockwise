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
import { Permission } from '../auth/decorators/permission.decorator';

@Controller('item-competences')
export class ItemCompetencesController {
  constructor(
    private readonly itemCompetencesService: ItemCompetencesService,
  ) {}

  @Post()
  @Permission('item-competences:create')
  create(@Body() createItemCompetenceDto: CreateItemCompetenceDto) {
    return this.itemCompetencesService.create(createItemCompetenceDto);
  }

  @Get()
  @Permission('item-competences:list')
  findAll() {
    return this.itemCompetencesService.findAll();
  }

  @Get(':id')
  @Permission('item-competences:list')
  findOne(@Param('id') id: string) {
    return this.itemCompetencesService.findOne(+id);
  }

  @Patch(':id')
  @Permission('item-competences:update')
  update(
    @Param('id') id: string,
    @Body() updateItemCompetenceDto: UpdateItemCompetenceDto,
  ) {
    return this.itemCompetencesService.update(+id, updateItemCompetenceDto);
  }

  @Delete(':id')
  @Permission('item-competences:delete')
  remove(@Param('id') id: string) {
    return this.itemCompetencesService.remove(+id);
  }
}
