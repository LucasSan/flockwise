import { ApiProperty } from '@nestjs/swagger';
import { EvaluationStatusEnum } from '@prisma/client';
import { IsEnum } from 'class-validator';

export class EvaluationUpdateDto {
  @ApiProperty({
    enum: EvaluationStatusEnum,
    enumName: 'EvaluationStatusEnum',
    description: 'The role of the user',
    default: EvaluationStatusEnum.PENDING,
  })
  @IsEnum(EvaluationStatusEnum)
  readonly status: EvaluationStatusEnum;
}
