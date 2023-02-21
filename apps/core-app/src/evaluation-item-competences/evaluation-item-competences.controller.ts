import { Controller, Get, Body, Patch, Param, Delete } from '@nestjs/common';
import { EvaluationItemCompetencesService } from './evaluation-item-competences.service';
import { UpdateEvaluationItemCompetenceDto } from './dto/update-evaluation-item-competence.dto';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { User } from '../users/entities/user.entity';

@Controller('evaluation-item-competences')
export class EvaluationItemCompetencesController {
  constructor(
    private readonly evaluationItemCompetencesService: EvaluationItemCompetencesService,
  ) {}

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
    @CurrentUser() user: User,
  ) {
    return this.evaluationItemCompetencesService.update(
      +id,
      updateEvaluationItemCompetenceDto,
      user,
    );
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.evaluationItemCompetencesService.remove(+id);
  }
}
