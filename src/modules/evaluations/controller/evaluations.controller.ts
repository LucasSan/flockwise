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
  NotFoundException,
} from '@nestjs/common';
import { EvaluationsService } from '../services/evaluations.service';
import { EvaluationDto } from '../dto/evaluation.dto';
import { Permission } from '../../../auth/decorators/permission.decorator';
import { ApiNoContentResponse } from '@nestjs/swagger';
import { EvaluationResponseDto } from '../dto/evaluationResponse.dto';

@Controller('evaluations')
export class EvaluationsController {
  constructor(private readonly evaluationsService: EvaluationsService) {}

  @Post()
  @Permission('evaluations:create')
  async create(@Body() body: EvaluationDto) {
    return this.evaluationsService.create(body);
  }

  @Get()
  @Permission('evaluations:list')
  async findAll(): Promise<Array<EvaluationResponseDto>> {
    return this.evaluationsService.findAll({});
  }

  @Get(':id')
  @Permission('evaluations:list')
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<EvaluationResponseDto> {
    const result = await this.evaluationsService.findOne({ id });
    if (!result) throw new NotFoundException('Evaluation not found!');
    return result;
  }

  @Get(':id/item-competences')
  @Permission('evaluations:list')
  async findItemCompetencesByEvaluationId(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.evaluationsService.findItemCompetencesByEvaluationId({ id });
  }

  @Patch(':id')
  @Permission('evaluations:update')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: EvaluationDto,
  ) {
    return this.evaluationsService.update({ id }, body);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission('evaluations:delete')
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.evaluationsService.delete({ id });
  }
}
