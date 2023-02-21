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

@Controller('score-ranges')
export class ScoreRangesController {
  constructor(private readonly scoreRangesService: ScoreRangesService) {}

  @Post()
  create(@Body() createScoreRangeDto: CreateScoreRangeDto) {
    return this.scoreRangesService.create(createScoreRangeDto);
  }

  @Get()
  findAll() {
    return this.scoreRangesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.scoreRangesService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateScoreRangeDto: UpdateScoreRangeDto,
  ) {
    return this.scoreRangesService.update(+id, updateScoreRangeDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.scoreRangesService.remove(+id);
  }
}
