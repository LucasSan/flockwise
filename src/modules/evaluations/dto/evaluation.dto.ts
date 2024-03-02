import { ApiProperty } from '@nestjs/swagger';
import { EvaluationStatusEnum } from '@prisma/client';
import { IsEnum, IsNumber, IsOptional } from 'class-validator';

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

  @ApiProperty({
    enum: EvaluationStatusEnum,
    enumName: 'EvaluationStatusEnum',
    description: 'The role of the user',
    default: EvaluationStatusEnum.PENDING,
  })
  @IsEnum(EvaluationStatusEnum)
  readonly status: EvaluationStatusEnum;
}
