import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsNumber,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class ScoreRangeDto {
  @ApiProperty({
    type: String,
    description: 'Score Range Name',
    nullable: false,
    required: true,
  })
  @IsString()
  @MaxLength(191)
  @MinLength(3)
  readonly name: string;

  @ApiProperty({
    type: Number,
    description: 'Score value',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly score: number;
}

export class GroupScoreRangeDto {
  @ApiProperty({
    type: String,
    description: 'Group Score Range Name',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly name: string;

  @ApiProperty({
    type: Array<ScoreRangeDto>,
    description: 'Score Range List',
    nullable: false,
    required: true,
    isArray: true,
  })
  @IsArray()
  @Type(() => ScoreRangeDto)
  readonly scores: Array<ScoreRangeDto>;
}
