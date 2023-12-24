import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString } from 'class-validator';

export class ScoreRangeResponseDto {
  @ApiProperty({
    type: Number,
    description: 'Score Range Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly id: number;

  @ApiProperty({
    type: String,
    description: 'Score Range Name',
    nullable: false,
    required: true,
  })
  @IsString()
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
