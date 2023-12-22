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
import { EvaluationTypesService } from '../services/evaluation-types.service';
import { EvaluationTypeDto } from '../dto/evaluation-type.dto';
import { CurrentUser } from '../../../auth/decorators/current-user.decorator';
import { User } from '../../users/entities/user.entity';
import { Permission } from '../../../auth/decorators/permission.decorator';
import { ApiNoContentResponse } from '@nestjs/swagger';

@Controller('evaluation-types')
export class EvaluationTypesController {
  constructor(
    private readonly evaluationTypesService: EvaluationTypesService,
  ) {}

  @Post()
  @Permission('evaluation-types:create')
  async create(@Body() body: EvaluationTypeDto, @CurrentUser() user: User) {
    return this.evaluationTypesService.create(body, user);
  }

  @Get()
  @Permission('evaluation-types:list')
  async findAll(@CurrentUser() user: User) {
    return this.evaluationTypesService.findAll(user);
  }

  @Get(':id')
  @Permission('evaluation-types:list')
  async findOne(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: User,
  ) {
    return this.evaluationTypesService.findOne({ id }, user);
  }

  @Patch(':id')
  @Permission('evaluation-types:update')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: EvaluationTypeDto,
    @CurrentUser() user: User,
  ) {
    return this.evaluationTypesService.update({ id }, body, user);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission('evaluation-types:delete')
  async delete(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: User,
  ): Promise<void> {
    await this.evaluationTypesService.delete({ id }, user);
  }
}
