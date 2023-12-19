import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { ScoreRangesService } from './score-ranges.service';
import { CreateScoreRangeDto } from './dto/create-score-range.dto';
import { UpdateScoreRangeDto } from './dto/update-score-range.dto';
import { Permission } from '../../auth/decorators/permission.decorator';

@Controller('score-ranges')
export class ScoreRangesController {
  constructor(private readonly scoreRangesService: ScoreRangesService) {}

  @Post()
  @Permission('score-ranges:create')
  create(@Body() createScoreRangeDto: CreateScoreRangeDto) {
    return this.scoreRangesService.create(createScoreRangeDto);
  }

  @Get()
  @Permission('score-ranges:list')
  findAll() {
    return this.scoreRangesService.findAll();
  }

  @Get(':id')
  @Permission('score-ranges:list')
  findOne(@Param('id') id: string) {
    return this.scoreRangesService.findOne(+id);
  }

  @Patch(':id')
  @Permission('score-ranges:update')
  update(
    @Param('id') id: string,
    @Body() updateScoreRangeDto: UpdateScoreRangeDto,
  ) {
    return this.scoreRangesService.update(+id, updateScoreRangeDto);
  }

  @Delete(':id')
  @Permission('score-ranges:delete')
  remove(@Param('id') id: string) {
    return this.scoreRangesService.remove(+id);
  }
}
