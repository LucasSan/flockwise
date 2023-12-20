import { ApiProperty } from '@nestjs/swagger';
import { IsNumber } from 'class-validator';

export class EvaluationDto {
  @ApiProperty({
    type: Number,
    description: 'Evaluation Cycle Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly evaluationCycleId: number;

  @ApiProperty({
    type: Number,
    description: 'User Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly userId: number;

  @ApiProperty({
    type: Number,
    description: 'Evaluator Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly evaluatorId: number;

  @ApiProperty({
    type: Number,
    description: 'Evaluation Type Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly evaluationTypeId: number;
}
