import {
  Controller,
  Get,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { EvaluationItemCompetencesService } from '../services/evaluation-item-competences.service';
import { CurrentUser } from '../../auth/decorators/current-user.decorator';
import { User } from '../../users/entities/user.entity';
import { Permission } from '../../auth/decorators/permission.decorator';
import { EvaluationItemCompetenceDto } from '../dto/evaluation-item-competence.dto';

@Controller('evaluation-item-competences')
export class EvaluationItemCompetencesController {
  constructor(
    private readonly evaluationItemCompetencesService: EvaluationItemCompetencesService,
  ) {}

  @Get()
  @Permission('evaluation-item-competences:list')
  async findAll() {
    return this.evaluationItemCompetencesService.findAll({});
  }

  @Get(':id')
  @Permission('evaluation-item-competences:list')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.evaluationItemCompetencesService.findOne({ id });
  }

  @Patch(':id')
  @Permission('evaluation-item-competences:update')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body()
    body: EvaluationItemCompetenceDto,
    @CurrentUser() user: User,
  ) {
    return this.evaluationItemCompetencesService.update({ id }, body, user);
  }

  @Delete(':id')
  @Permission('evaluation-item-competences:delete')
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.evaluationItemCompetencesService.delete({ id });
  }
}
