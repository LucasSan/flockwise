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
import { EvaluationCyclesService } from './evaluation-cycles.service';
import { CreateEvaluationCycleDto } from './dto/create-evaluation-cycle.dto';
import { UpdateEvaluationCycleDto } from './dto/update-evaluation-cycle.dto';
import { User } from '../users/entities/user.entity';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { PerfilGuard } from '../auth/guards/perfil.guard';

@Controller('evaluation-cycles')
export class EvaluationCyclesController {
  constructor(
    private readonly evaluationCyclesService: EvaluationCyclesService,
  ) {}

  @Post()
  @UseGuards(PerfilGuard)
  async create(
    @Body() createEvaluationCycleDto: CreateEvaluationCycleDto,
    @CurrentUser() user: User,
  ) {
    return this.evaluationCyclesService.create(createEvaluationCycleDto, user);
  }

  @Get()
  @UseGuards(PerfilGuard)
  async findAll(@CurrentUser() user: User) {
    return this.evaluationCyclesService.findAll(user);
  }

  @Get(':id')
  @UseGuards(PerfilGuard)
  async findOne(@Param('id') id: string, @CurrentUser() user: User) {
    return this.evaluationCyclesService.findOne(+id, user);
  }

  @Patch(':id')
  @UseGuards(PerfilGuard)
  async update(
    @Param('id') id: string,
    @Body() updateEvaluationCycleDto: UpdateEvaluationCycleDto,
    @CurrentUser() user: User,
  ) {
    return this.evaluationCyclesService.update(
      +id,
      updateEvaluationCycleDto,
      user,
    );
  }

  @Delete(':id')
  @UseGuards(PerfilGuard)
  async remove(@Param('id') id: string, @CurrentUser() user: User) {
    return this.evaluationCyclesService.remove(+id, user);
  }

  @Get(':id/evaluations')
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
