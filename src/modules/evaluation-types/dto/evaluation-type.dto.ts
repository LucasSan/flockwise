import { ApiProperty } from '@nestjs/swagger';
import { EvaluationTypeEnum } from '@prisma/client';
import { IsEnum, IsNumber } from 'class-validator';

export class EvaluationTypeDto {
  @ApiProperty({
    type: String,
    description: 'Evaluation type name',
    nullable: false,
    required: true,
    enum: EvaluationTypeEnum,
  })
  @IsEnum(EvaluationTypeEnum)
  readonly name: EvaluationTypeEnum;

  @ApiProperty({
    type: Number,
    description: 'Weight',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly weight: number;
}
