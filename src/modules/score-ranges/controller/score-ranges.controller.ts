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
import { ScoreRangesService } from '../services/score-ranges.service';
import { ScoreRangeDto } from '../dto/score-range.dto';
import { Permission } from '../../../auth/decorators/permission.decorator';
import { CurrentUser } from '@auth/decorators/current-user.decorator';
import { User } from '@modules/users/entities/user.entity';
import {
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiResponse,
} from '@nestjs/swagger';
import { ScoreRangeResponseDto } from '../dto/score-rangeResponse.dto';

@Controller('score-ranges')
export class ScoreRangesController {
  constructor(private readonly scoreRangesService: ScoreRangesService) {}

  @Post()
  @ApiResponse({
    status: 201,
    description: 'Create Score Range',
    type: ScoreRangeResponseDto,
  })
  @Permission('score-ranges:create')
  async create(
    @Body() body: ScoreRangeDto,
    @CurrentUser() user: User,
  ): Promise<ScoreRangeResponseDto> {
    const result = await this.scoreRangesService.create(body, user);
    return this.scoreRangesService.findOne({ id: result.id });
  }

  @Get()
  @ApiResponse({
    status: 200,
    description: 'List Score Range',
    type: [ScoreRangeResponseDto],
  })
  @Permission('score-ranges:list')
  async findAll(): Promise<Array<ScoreRangeResponseDto>> {
    return this.scoreRangesService.findAll({});
  }

  @Get(':id')
  @ApiResponse({
    status: 200,
    description: 'Score Range by Id',
    type: ScoreRangeResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'Score Range not found!',
  })
  @Permission('score-ranges:list')
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<ScoreRangeResponseDto> {
    const result = await this.scoreRangesService.findOne({ id });
    if (!result) throw new NotFoundException('Score Range not found!');
    return result;
  }

  @Patch(':id')
  @ApiResponse({
    status: 200,
    description: 'Score Range by Id',
    type: ScoreRangeResponseDto,
  })
  @Permission('score-ranges:update')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: ScoreRangeDto,
  ): Promise<ScoreRangeResponseDto> {
    await this.scoreRangesService.update({ id }, body);
    return this.scoreRangesService.findOne({ id });
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission('score-ranges:delete')
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.scoreRangesService.delete({ id });
  }
}
