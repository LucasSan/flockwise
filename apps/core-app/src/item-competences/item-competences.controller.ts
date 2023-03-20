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
  @Permission('competences:create')
  create(@Body() createItemCompetenceDto: CreateItemCompetenceDto) {
    return this.itemCompetencesService.create(createItemCompetenceDto);
  }

  @Get()
  @Permission('competences:list')
  findAll() {
    return this.itemCompetencesService.findAll();
  }

  @Get(':id')
  @Permission('competences:list')
  findOne(@Param('id') id: string) {
    return this.itemCompetencesService.findOne(+id);
  }

  @Patch(':id')
  @Permission('competences:update')
  update(
    @Param('id') id: string,
    @Body() updateItemCompetenceDto: UpdateItemCompetenceDto,
  ) {
    return this.itemCompetencesService.update(+id, updateItemCompetenceDto);
  }

  @Delete(':id')
  @Permission('competences:delete')
  remove(@Param('id') id: string) {
    return this.itemCompetencesService.remove(+id);
  }
}
