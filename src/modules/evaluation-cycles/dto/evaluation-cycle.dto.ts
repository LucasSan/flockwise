import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsDate,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class EvaluationCycleDto {
  @ApiProperty({
    type: String,
    description: 'Evaluation Cycle name',
    nullable: false,
    required: true,
  })
  @IsString()
  @MaxLength(191)
  @MinLength(3)
  readonly name: string;

  @ApiProperty({
    type: String,
    description: 'Evaluation Cycle description',
    nullable: true,
    required: false,
  })
  @IsString()
  @IsOptional()
  readonly description: string;

  @ApiProperty({
    type: Date,
    description: 'Evaluation Cycle start date',
    nullable: false,
    required: true,
  })
  @Type(() => Date)
  @IsDate()
  readonly cycleStartAt: Date;

  @ApiProperty({
    type: Date,
    description: 'Evaluation Cycle end date',
    nullable: false,
    required: true,
  })
  @Type(() => Date)
  @IsDate()
  readonly cycleEndAt: Date;

  @ApiProperty({
    type: String,
    description: 'Evaluation Cycle score range name',
    nullable: false,
    required: true,
  })
  @IsString()
  @MaxLength(191)
  @MinLength(3)
  readonly scoreRangeName: string;
}
