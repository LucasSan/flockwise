import { ApiProperty } from '@nestjs/swagger';
import { EvaluationTypeEnum } from '@prisma/client';
import { IsEnum, IsNumber } from 'class-validator';

export class EvaluationTypeResponseDto {
  @ApiProperty({
    type: Number,
    description: 'Evaluation Type Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly id: number;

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
