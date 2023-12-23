import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsDate, IsNumber, IsOptional, IsString } from 'class-validator';

export class EvaluationCycleResponseDto {
  @ApiProperty({
    type: Number,
    description: 'Evaluation Cycle Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly id: number;

  @ApiProperty({
    type: String,
    description: 'Evaluation Cycle name',
    nullable: false,
    required: true,
  })
  @IsString()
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
}
