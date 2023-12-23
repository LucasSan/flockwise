import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  ParseIntPipe,
  NotFoundException,
} from '@nestjs/common';
import { Permission } from '../../../auth/decorators/permission.decorator';
import { CompetencesService } from '../services/competences.service';
import { CompetenceDto } from '../dto/competence.dto';
import { CompetenceResponseDto } from '../dto/competenceReponse.dto';
import {
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiResponse,
} from '@nestjs/swagger';

@Controller('competences')
export class CompetencesController {
  constructor(private readonly competencesService: CompetencesService) {}

  @Post()
  @ApiResponse({
    status: 201,
    description: 'Create Competence',
    type: CompetenceResponseDto,
  })
  @Permission('competences:create')
  async create(@Body() body: CompetenceDto): Promise<CompetenceResponseDto> {
    const result = await this.competencesService.create(body);
    return this.competencesService.findOne({ id: result.id });
  }

  @Get()
  @ApiResponse({
    status: 200,
    description: 'List of Competences',
    type: [CompetenceResponseDto],
  })
  @Permission('competences:list')
  async findAll(): Promise<Array<CompetenceResponseDto>> {
    return this.competencesService.findAll({});
  }

  @Get(':id')
  @ApiResponse({
    status: 200,
    description: 'Competence by Id',
    type: CompetenceResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'Competence not found!',
  })
  @Permission('competences:list')
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<CompetenceResponseDto> {
    const result = await this.competencesService.findOne({ id });
    if (!result) throw new NotFoundException('Competence not found!');
    return result;
  }

  @Patch(':id')
  @ApiResponse({
    status: 200,
    description: 'Update Competence by Id',
    type: CompetenceResponseDto,
  })
  @Permission('competences:update')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: CompetenceDto,
  ): Promise<CompetenceResponseDto> {
    await this.competencesService.update({ id }, body);
    return this.competencesService.findOne({ id });
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission('competences:delete')
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.competencesService.delete({ id });
  }
}
