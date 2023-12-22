import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString } from 'class-validator';

export class ScoreRangeDto {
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

  @ApiProperty({
    type: Number,
    description: 'Evaluation Cycle Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly evaluationCycleId: number;
}
