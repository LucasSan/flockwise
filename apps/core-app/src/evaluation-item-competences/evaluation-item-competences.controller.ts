import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { EvaluationItemCompetencesService } from './evaluation-item-competences.service';
import { CreateEvaluationItemCompetenceDto } from './dto/create-evaluation-item-competence.dto';
import { UpdateEvaluationItemCompetenceDto } from './dto/update-evaluation-item-competence.dto';

@Controller('evaluation-item-competences')
export class EvaluationItemCompetencesController {
  constructor(
    private readonly evaluationItemCompetencesService: EvaluationItemCompetencesService,
  ) {}

  @Post()
  create(
    @Body()
    createEvaluationItemCompetenceDto: CreateEvaluationItemCompetenceDto,
  ) {
    return this.evaluationItemCompetencesService.create(
      createEvaluationItemCompetenceDto,
    );
  }

  @Get()
  findAll() {
    return this.evaluationItemCompetencesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.evaluationItemCompetencesService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body()
    updateEvaluationItemCompetenceDto: UpdateEvaluationItemCompetenceDto,
  ) {
    return this.evaluationItemCompetencesService.update(
      +id,
      updateEvaluationItemCompetenceDto,
    );
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.evaluationItemCompetencesService.remove(+id);
  }
}
