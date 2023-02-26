import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { EvaluationTypesService } from './evaluation-types.service';
import { CreateEvaluationTypeDto } from './dto/create-evaluation-type.dto';
import { UpdateEvaluationTypeDto } from './dto/update-evaluation-type.dto';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { User } from '../users/entities/user.entity';
import { Permission } from '../auth/decorators/permission.decorator';

@Controller('evaluation-types')
export class EvaluationTypesController {
  constructor(
    private readonly evaluationTypesService: EvaluationTypesService,
  ) {}

  @Post()
  @Permission('evaluation-types:create')
  create(
    @Body() createEvaluationTypeDto: CreateEvaluationTypeDto,
    @CurrentUser() user: User,
  ) {
    return this.evaluationTypesService.create(createEvaluationTypeDto, user);
  }

  @Get()
  @Permission('evaluation-types:list')
  findAll(@CurrentUser() user: User) {
    return this.evaluationTypesService.findAll(user);
  }

  @Get(':id')
  @Permission('evaluation-types:list')
  findOne(@Param('id') id: string, @CurrentUser() user: User) {
    return this.evaluationTypesService.findOne(+id, user);
  }

  @Patch(':id')
  @Permission('evaluation-types:update')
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
  @Permission('evaluation-types:delete')
  remove(@Param('id') id: string, @CurrentUser() user: User) {
    return this.evaluationTypesService.remove(+id, user);
  }
}
