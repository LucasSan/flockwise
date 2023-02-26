import { Controller, Get, Body, Patch, Param, Delete } from '@nestjs/common';
import { EvaluationItemCompetencesService } from './evaluation-item-competences.service';
import { UpdateEvaluationItemCompetenceDto } from './dto/update-evaluation-item-competence.dto';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { User } from '../users/entities/user.entity';
import { Permission } from '../auth/decorators/permission.decorator';

@Controller('evaluation-item-competences')
export class EvaluationItemCompetencesController {
  constructor(
    private readonly evaluationItemCompetencesService: EvaluationItemCompetencesService,
  ) {}

  @Get()
  @Permission('evaluation-item-competences:list')
  findAll() {
    return this.evaluationItemCompetencesService.findAll();
  }

  @Get(':id')
  @Permission('evaluation-item-competences:list')
  findOne(@Param('id') id: string) {
    return this.evaluationItemCompetencesService.findOne(+id);
  }

  @Patch(':id')
  @Permission('evaluation-item-competences:update')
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
  @Permission('evaluation-item-competences:delete')
  remove(@Param('id') id: string) {
    return this.evaluationItemCompetencesService.remove(+id);
  }
}
