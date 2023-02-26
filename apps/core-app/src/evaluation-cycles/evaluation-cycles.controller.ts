import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { EvaluationCyclesService } from './evaluation-cycles.service';
import { CreateEvaluationCycleDto } from './dto/create-evaluation-cycle.dto';
import { UpdateEvaluationCycleDto } from './dto/update-evaluation-cycle.dto';
import { User } from '../users/entities/user.entity';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Permission } from '../auth/decorators/permission.decorator';

@Controller('evaluation-cycles')
export class EvaluationCyclesController {
  constructor(
    private readonly evaluationCyclesService: EvaluationCyclesService,
  ) {}

  @Post()
  @Permission('evaluation-cycles:create')
  async create(
    @Body() createEvaluationCycleDto: CreateEvaluationCycleDto,
    @CurrentUser() user: User,
  ) {
    return this.evaluationCyclesService.create(createEvaluationCycleDto, user);
  }

  @Get()
  @Permission('evaluation-cycles:list')
  async findAll(@CurrentUser() user: User) {
    return this.evaluationCyclesService.findAll(user);
  }

  @Get(':id')
  @Permission('evaluation-cycles:list')
  async findOne(@Param('id') id: string, @CurrentUser() user: User) {
    return this.evaluationCyclesService.findOne(+id, user);
  }

  @Patch(':id')
  @Permission('evaluation-cycles:update')
  async update(
    @Param('id') id: string,
    @Body() updateEvaluationCycleDto: UpdateEvaluationCycleDto,
  ) {
    return this.evaluationCyclesService.update(+id, updateEvaluationCycleDto);
  }

  @Delete(':id')
  @Permission('evaluation-cycles:delete')
  async remove(@Param('id') id: string) {
    return this.evaluationCyclesService.remove(+id);
  }

  @Get(':id/evaluations')
  @Permission('evaluation-cycles:list')
  async findEvaluationsByEvaluationCycleId(
    @Param('id') id: string,
    @CurrentUser() user: User,
  ) {
    return this.evaluationCyclesService.findEvaluationsByEvaluationCycleId(
      +id,
      user,
    );
  }
}
