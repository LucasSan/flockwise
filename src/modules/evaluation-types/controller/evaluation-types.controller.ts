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
import { EvaluationTypesService } from '../services/evaluation-types.service';
import { EvaluationTypeDto } from '../dto/evaluation-type.dto';
import { CurrentUser } from '../../../auth/decorators/current-user.decorator';
import { User } from '../../users/entities/user.entity';
import { Permission } from '../../../auth/decorators/permission.decorator';
import {
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiResponse,
} from '@nestjs/swagger';
import { EvaluationTypeResponseDto } from '../dto/evaluation-typeResponse.dto';

@Controller('evaluation-types')
export class EvaluationTypesController {
  constructor(
    private readonly evaluationTypesService: EvaluationTypesService,
  ) {}

  @Post()
  @ApiResponse({
    status: 200,
    description: 'Create Evaluation Type',
    type: EvaluationTypeResponseDto,
  })
  @Permission('evaluation-types:create')
  async create(
    @Body() body: EvaluationTypeDto,
    @CurrentUser() user: User,
  ): Promise<EvaluationTypeResponseDto> {
    const result = await this.evaluationTypesService.create(body, user);
    return this.evaluationTypesService.findOne({ id: result.id }, user);
  }

  @Get()
  @ApiResponse({
    status: 200,
    description: 'List Evaluation Type',
    type: [EvaluationTypeResponseDto],
  })
  @Permission('evaluation-types:list')
  async findAll(
    @CurrentUser() user: User,
  ): Promise<Array<EvaluationTypeResponseDto>> {
    return this.evaluationTypesService.findAll(user);
  }

  @Get(':id')
  @ApiResponse({
    status: 200,
    description: 'Evaluation Type by Id',
    type: EvaluationTypeResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'Evaluation Type not found!',
  })
  @Permission('evaluation-types:list')
  async findOne(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: User,
  ): Promise<EvaluationTypeResponseDto> {
    const result = await this.evaluationTypesService.findOne({ id }, user);
    if (!result) throw new NotFoundException('Evaluation Type not found!');
    return result;
  }

  @Patch(':id')
  @ApiResponse({
    status: 200,
    description: 'Update Evaluation Type by Id',
    type: EvaluationTypeResponseDto,
  })
  @Permission('evaluation-types:update')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: EvaluationTypeDto,
    @CurrentUser() user: User,
  ): Promise<EvaluationTypeResponseDto> {
    await this.evaluationTypesService.update({ id }, body, user);
    return this.evaluationTypesService.findOne({ id }, user);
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
