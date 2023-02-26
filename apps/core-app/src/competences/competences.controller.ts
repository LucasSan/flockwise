import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { Permission } from '../auth/decorators/permission.decorator';
import { CompetencesService } from './competences.service';
import { CreateCompetenceDto } from './dto/create-competence.dto';
import { UpdateCompetenceDto } from './dto/update-competence.dto';

@Controller('competences')
export class CompetencesController {
  constructor(private readonly competencesService: CompetencesService) {}

  @Post()
  @Permission('competences:create')
  create(@Body() createCompetenceDto: CreateCompetenceDto) {
    return this.competencesService.create(createCompetenceDto);
  }

  @Get()
  @Permission('competences:list')
  findAll() {
    return this.competencesService.findAll();
  }

  @Get(':id')
  @Permission('competences:list')
  findOne(@Param('id') id: string) {
    return this.competencesService.findOne(+id);
  }

  @Patch(':id')
  @Permission('competences:update')
  update(
    @Param('id') id: string,
    @Body() updateCompetenceDto: UpdateCompetenceDto,
  ) {
    return this.competencesService.update(+id, updateCompetenceDto);
  }

  @Delete(':id')
  @Permission('competences:delete')
  remove(@Param('id') id: string) {
    return this.competencesService.remove(+id);
  }

  @Get(':id/item-competences')
  @Permission('competences:list')
  findItemCompetencesByCompetenceId(@Param('id') id: string) {
    return this.competencesService.findItemCompetencesByCompetenceId(+id);
  }
}
