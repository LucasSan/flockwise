import {
  Controller,
  Get,
  Param,
  Delete,
  ParseIntPipe,
  HttpCode,
} from '@nestjs/common';
import { EvaluationItemCompetencesService } from '../services/evaluation-item-competences.service';
import { Permission } from '../../../auth/decorators/permission.decorator';
import { ApiNoContentResponse } from '@nestjs/swagger';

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

  // @Patch(':id')
  // @Permission('evaluation-item-competences:update')
  // async update(
  //   @Param('id', ParseIntPipe) id: number,
  //   @Body()
  //   body: EvaluationItemCompetenceDto,
  //   @CurrentUser() user: User,
  // ) {
  //   return this.evaluationItemCompetencesService.update({ id }, body, user);
  // }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission('evaluation-item-competences:delete')
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.evaluationItemCompetencesService.delete({ id });
  }
}
