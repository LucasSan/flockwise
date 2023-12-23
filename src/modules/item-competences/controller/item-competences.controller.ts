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
import { ItemCompetencesService } from '../services/item-competences.service';
import { ItemCompetenceDto } from '../dto/item-competence.dto';
import { Permission } from '../../../auth/decorators/permission.decorator';
import {
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiResponse,
} from '@nestjs/swagger';
import { ItemCompetenceResponseDto } from '../dto/item-competenceResponse.dto';

@Controller('item-competences')
export class ItemCompetencesController {
  constructor(
    private readonly itemCompetencesService: ItemCompetencesService,
  ) {}

  @Post()
  @ApiResponse({
    status: 201,
    description: 'Create Item Competence',
    type: ItemCompetenceResponseDto,
  })
  @Permission('competences:create')
  async create(
    @Body() body: ItemCompetenceDto,
  ): Promise<ItemCompetenceResponseDto> {
    const result = await this.itemCompetencesService.create(body);
    return this.itemCompetencesService.findOne({ id: result.id });
  }

  @Get()
  @ApiResponse({
    status: 200,
    description: 'List Item Competence',
    type: [ItemCompetenceResponseDto],
  })
  @Permission('competences:list')
  async findAll(): Promise<Array<ItemCompetenceResponseDto>> {
    return this.itemCompetencesService.findAll({});
  }

  @Get(':id')
  @ApiResponse({
    status: 200,
    description: 'Item Competence by Id',
    type: ItemCompetenceResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'Item Competence not found!',
  })
  @Permission('competences:list')
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<ItemCompetenceResponseDto> {
    const result = await this.itemCompetencesService.findOne({ id });
    if (!result) throw new NotFoundException('Item Competence not found!');
    return result;
  }

  @Patch(':id')
  @ApiResponse({
    status: 200,
    description: 'Update Item Competence by Id',
    type: ItemCompetenceResponseDto,
  })
  @Permission('competences:update')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: ItemCompetenceDto,
  ): Promise<ItemCompetenceResponseDto> {
    await this.itemCompetencesService.update({ id }, body);
    return this.itemCompetencesService.findOne({ id });
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission('competences:delete')
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.itemCompetencesService.delete({ id });
  }
}
