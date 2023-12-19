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
import { ItemCompetencesService } from '../services/item-competences.service';
import { ItemCompetenceDto } from '../dto/item-competence.dto';
import { Permission } from '../../../auth/decorators/permission.decorator';

@Controller('item-competences')
export class ItemCompetencesController {
  constructor(
    private readonly itemCompetencesService: ItemCompetencesService,
  ) {}

  @Post()
  @Permission('competences:create')
  create(@Body() body: ItemCompetenceDto) {
    return this.itemCompetencesService.create(body);
  }

  @Get()
  @Permission('competences:list')
  findAll() {
    return this.itemCompetencesService.findAll({});
  }

  @Get(':id')
  @Permission('competences:list')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.itemCompetencesService.findOne({ id });
  }

  @Patch(':id')
  @Permission('competences:update')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: ItemCompetenceDto,
  ) {
    return this.itemCompetencesService.update({ id }, body);
  }

  @Delete(':id')
  @Permission('competences:delete')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.itemCompetencesService.delete({ id });
  }
}
