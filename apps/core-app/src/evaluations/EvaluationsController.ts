import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { EvaluationsService } from './evaluations.service';
import { CreateEvaluationDto } from './dto/create-evaluation.dto';
import { UpdateEvaluationDto } from './dto/update-evaluation.dto';
import { Permission } from '../auth/decorators/permission.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { User } from '@prisma/client';

@Controller('evaluations')
export class EvaluationsController {
  constructor(private readonly evaluationsService: EvaluationsService) {}

  @Post()
  @Permission('evaluations:create')
  create(
    @Body() createEvaluationDto: CreateEvaluationDto,
    @CurrentUser() user: User,
  ) {
    return this.evaluationsService.create(createEvaluationDto);
  }

  @Get()
  @Permission('evaluations:list')
  findAll() {
    return this.evaluationsService.findAll();
  }

  @Get(':id')
  @Permission('evaluations:list')
  findOne(@Param('id') id: string) {
    return this.evaluationsService.findOne(+id);
  }

  @Get(':id/item-competences')
  @Permission('evaluations:list')
  findItemCompetencesByEvaluationId(@Param('id') id: string) {
    return this.evaluationsService.findItemCompetencesByEvaluationId(+id);
  }

  @Patch(':id')
  @Permission('evaluations:update')
  update(
    @Param('id') id: string,
    @Body() updateEvaluationDto: UpdateEvaluationDto,
  ) {
    return this.evaluationsService.update(+id, updateEvaluationDto);
  }

  @Delete(':id')
  @Permission('evaluations:delete')
  remove(@Param('id') id: string) {
    return this.evaluationsService.remove(+id);
  }
}
