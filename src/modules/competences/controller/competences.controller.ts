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
} from '@nestjs/common';
import { Permission } from '../../../auth/decorators/permission.decorator';
import { CompetencesService } from '../services/competences.service';
import { CompetenceDto } from '../dto/competence.dto';
import { Competences } from '@prisma/client';
import { ICompetenceResponse } from '../interfaces/competence.interface';
import { ApiNoContentResponse } from '@nestjs/swagger';

@Controller('competences')
export class CompetencesController {
  constructor(private readonly competencesService: CompetencesService) {}

  @Post()
  @Permission('competences:create')
  async create(@Body() body: CompetenceDto): Promise<Competences> {
    return this.competencesService.create(body);
  }

  @Get()
  @Permission('competences:list')
  async findAll(): Promise<Array<ICompetenceResponse>> {
    return this.competencesService.findAll({});
  }

  @Get(':id')
  @Permission('competences:list')
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<ICompetenceResponse> {
    return this.competencesService.findOne({ id });
  }

  @Patch(':id')
  @Permission('competences:update')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: CompetenceDto,
  ): Promise<Competences> {
    return this.competencesService.update({ id }, body);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission('competences:delete')
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.competencesService.delete({ id });
  }

  @Get(':id/item-competences')
  @Permission('competences:list')
  async findItemCompetencesByCompetenceId(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<ICompetenceResponse> {
    return this.competencesService.findOne({ id });
  }
}
