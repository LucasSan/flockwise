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
import {
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiResponse,
} from '@nestjs/swagger';
import { EvaluationResponseDto } from '../dto/evaluationResponse.dto';

@Controller('evaluations')
export class EvaluationsController {
  constructor(private readonly evaluationsService: EvaluationsService) {}

  @Post()
  @ApiResponse({
    status: 201,
    description: 'Create Evaluation',
    type: EvaluationResponseDto,
  })
  @Permission('evaluations:create')
  async create(@Body() body: EvaluationDto) {
    const result = await this.evaluationsService.create(body);
    return this.evaluationsService.findOne({ id: result.id });
  }

  @Get()
  @ApiResponse({
    status: 200,
    description: 'List Evaluations',
    type: [EvaluationResponseDto],
  })
  @Permission('evaluations:list')
  async findAll(): Promise<Array<EvaluationResponseDto>> {
    return this.evaluationsService.findAll({});
  }

  @Get(':id')
  @ApiResponse({
    status: 200,
    description: 'Evaluation by Id',
    type: EvaluationResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'Evaluation not found!',
  })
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
  @ApiResponse({
    status: 200,
    description: 'Update Evaluation by Id',
    type: EvaluationResponseDto,
  })
  @Permission('evaluations:update')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: EvaluationDto,
  ) {
    await this.evaluationsService.update({ id }, body);
    return this.evaluationsService.findOne({ id });
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission('evaluations:delete')
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.evaluationsService.delete({ id });
  }
}
