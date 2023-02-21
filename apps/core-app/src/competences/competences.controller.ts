import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { PerfilGuard } from '../auth/guards/perfil.guard';
import { CompetencesService } from './competences.service';
import { CreateCompetenceDto } from './dto/create-competence.dto';
import { UpdateCompetenceDto } from './dto/update-competence.dto';

@Controller('competences')
export class CompetencesController {
  constructor(private readonly competencesService: CompetencesService) {}

  @Post()
  @UseGuards(PerfilGuard)
  create(@Body() createCompetenceDto: CreateCompetenceDto) {
    return this.competencesService.create(createCompetenceDto);
  }

  @Get()
  @UseGuards(PerfilGuard)
  findAll() {
    return this.competencesService.findAll();
  }

  @Get(':id')
  @UseGuards(PerfilGuard)
  findOne(@Param('id') id: string) {
    return this.competencesService.findOne(+id);
  }

  @Patch(':id')
  @UseGuards(PerfilGuard)
  update(
    @Param('id') id: string,
    @Body() updateCompetenceDto: UpdateCompetenceDto,
  ) {
    return this.competencesService.update(+id, updateCompetenceDto);
  }

  @Delete(':id')
  @UseGuards(PerfilGuard)
  remove(@Param('id') id: string) {
    return this.competencesService.remove(+id);
  }

  @Get(':id/item-competences')
  findItemCompetencesByCompetenceId(@Param('id') id: string) {
    return this.competencesService.findItemCompetencesByCompetenceId(+id);
  }
}
