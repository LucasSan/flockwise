import { EvaluationTypeResponseDto } from '@modules/evaluation-types/dto/evaluation-typeResponse.dto';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsNumber, IsObject, IsString } from 'class-validator';

export class GenericResponseDto {
  @ApiProperty({
    type: Number,
    description: 'Evaluation Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly id: number;

  @ApiProperty({
    type: String,
    description: 'User Name',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly name: string;
}

export class EvaluationResponseDto {
  @ApiProperty({
    type: Number,
    description: 'Evaluation Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly id: number;

  @ApiProperty({
    type: EvaluationTypeResponseDto,
    description: 'Evaluation Type Object',
    nullable: false,
    required: true,
  })
  @IsObject()
  @Type(() => EvaluationTypeResponseDto)
  readonly evaluationType: EvaluationTypeResponseDto;

  @ApiProperty({
    type: GenericResponseDto,
    description: 'User Object',
    nullable: false,
    required: true,
  })
  @IsObject()
  @Type(() => GenericResponseDto)
  readonly user: GenericResponseDto;

  @ApiProperty({
    type: GenericResponseDto,
    description: 'Evaluator Object',
    nullable: false,
    required: true,
  })
  @IsObject()
  @Type(() => GenericResponseDto)
  readonly userEvaluator: GenericResponseDto;

  @ApiProperty({
    type: GenericResponseDto,
    description: 'Evaluation Cycle Object',
    nullable: false,
    required: true,
  })
  @IsObject()
  @Type(() => GenericResponseDto)
  readonly evaluationCycle: GenericResponseDto;
}
