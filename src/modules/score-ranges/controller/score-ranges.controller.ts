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
import { ScoreRangesService } from '../services/score-ranges.service';
import { ScoreRangeDto } from '../dto/score-range.dto';
import { Permission } from '../../../auth/decorators/permission.decorator';
import { CurrentUser } from '@auth/decorators/current-user.decorator';
import { User } from '@modules/users/entities/user.entity';
import { ApiNoContentResponse } from '@nestjs/swagger';

@Controller('score-ranges')
export class ScoreRangesController {
  constructor(private readonly scoreRangesService: ScoreRangesService) {}

  @Post()
  @Permission('score-ranges:create')
  async create(@Body() body: ScoreRangeDto, @CurrentUser() user: User) {
    return this.scoreRangesService.create(body, user);
  }

  @Get()
  @Permission('score-ranges:list')
  async findAll() {
    return this.scoreRangesService.findAll({});
  }

  @Get(':id')
  @Permission('score-ranges:list')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.scoreRangesService.findOne({ id });
  }

  @Patch(':id')
  @Permission('score-ranges:update')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: ScoreRangeDto,
  ) {
    return this.scoreRangesService.update({ id }, body);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission('score-ranges:delete')
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.scoreRangesService.delete({ id });
  }
}
