import { ApiProperty } from '@nestjs/swagger';
import { EvaluationStatusEnum } from '@prisma/client';
import { IsEnum, IsOptional, IsString } from 'class-validator';

export class EvaluationUpdateDto {
  @ApiProperty({
    enum: EvaluationStatusEnum,
    enumName: 'EvaluationStatusEnum',
    description: 'The role of the user',
    default: EvaluationStatusEnum.PENDING,
  })
  @IsEnum(EvaluationStatusEnum)
  readonly status: EvaluationStatusEnum;

  @ApiProperty({
    type: String,
    description: 'Evaluated strength',
    nullable: true,
    required: false,
  })
  @IsString()
  @IsOptional()
  readonly strength?: string;

  @ApiProperty({
    type: String,
    description: 'Evaluated improvement',
    nullable: true,
    required: false,
  })
  @IsString()
  @IsOptional()
  readonly improvement?: string;
}
