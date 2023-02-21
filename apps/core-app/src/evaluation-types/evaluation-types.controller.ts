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
import { EvaluationTypesService } from './evaluation-types.service';
import { CreateEvaluationTypeDto } from './dto/create-evaluation-type.dto';
import { UpdateEvaluationTypeDto } from './dto/update-evaluation-type.dto';
import { PerfilGuard } from '../auth/guards/perfil.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { User } from '../users/entities/user.entity';

@Controller('evaluation-types')
export class EvaluationTypesController {
  constructor(
    private readonly evaluationTypesService: EvaluationTypesService,
  ) {}

  @Post()
  @UseGuards(PerfilGuard)
  create(
    @Body() createEvaluationTypeDto: CreateEvaluationTypeDto,
    @CurrentUser() user: User,
  ) {
    return this.evaluationTypesService.create(createEvaluationTypeDto, user);
  }

  @Get()
  @UseGuards(PerfilGuard)
  findAll(@CurrentUser() user: User) {
    return this.evaluationTypesService.findAll(user);
  }

  @Get(':id')
  @UseGuards(PerfilGuard)
  findOne(@Param('id') id: string, @CurrentUser() user: User) {
    return this.evaluationTypesService.findOne(+id, user);
  }

  @Patch(':id')
  @UseGuards(PerfilGuard)
  update(
    @Param('id') id: string,
    @Body() updateEvaluationTypeDto: UpdateEvaluationTypeDto,
    @CurrentUser() user: User,
  ) {
    return this.evaluationTypesService.update(
      +id,
      updateEvaluationTypeDto,
      user,
    );
  }

  @Delete(':id')
  @UseGuards(PerfilGuard)
  remove(@Param('id') id: string, @CurrentUser() user: User) {
    return this.evaluationTypesService.remove(+id, user);
  }
}
