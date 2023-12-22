import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  HttpCode,
} from '@nestjs/common';
import { EvaluationCyclesService } from '../services/evaluation-cycles.service';
import { EvaluationCycleDto } from '../dto/evaluation-cycle.dto';
import { User } from '../../users/entities/user.entity';
import { CurrentUser } from '../../../auth/decorators/current-user.decorator';
import { Permission } from '../../../auth/decorators/permission.decorator';
import { ApiNoContentResponse } from '@nestjs/swagger';

@Controller('evaluation-cycles')
export class EvaluationCyclesController {
  constructor(
    private readonly evaluationCyclesService: EvaluationCyclesService,
  ) {}

  @Post()
  @Permission('evaluation-cycles:create')
  async create(@Body() body: EvaluationCycleDto, @CurrentUser() user: User) {
    return this.evaluationCyclesService.create(body, user);
  }

  @Get()
  @Permission('evaluation-cycles:list')
  async findAll(@CurrentUser() user: User) {
    return this.evaluationCyclesService.findAll(user);
  }

  @Get(':id')
  @Permission('evaluation-cycles:list')
  async findOne(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: User,
  ) {
    return this.evaluationCyclesService.findOne({ id }, user);
  }

  @Patch(':id')
  @Permission('evaluation-cycles:update')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: EvaluationCycleDto,
  ) {
    return this.evaluationCyclesService.update({ id }, body);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission('evaluation-cycles:delete')
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.evaluationCyclesService.delete({ id });
  }

  @Get(':id/evaluations')
  @Permission('evaluation-cycles:list')
  async findEvaluationsByEvaluationCycleId(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: User,
  ) {
    return this.evaluationCyclesService.findEvaluationsByEvaluationCycleId(
      { id },
      user,
    );
  }
}
