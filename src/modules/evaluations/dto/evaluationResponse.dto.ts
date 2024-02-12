import { EvaluationTypeResponseDto } from '@modules/evaluation-types/dto/evaluation-typeResponse.dto';
import { ItemCompetenceResponseDto } from '@modules/item-competences/dto/item-competenceResponse.dto';
import { ApiProperty } from '@nestjs/swagger';
import { EvaluationStatusEnum } from '@prisma/client';
import { Type } from 'class-transformer';
import { IsArray, IsNumber, IsObject, IsString } from 'class-validator';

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

class EvaluationCompetences {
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

  @ApiProperty({
    type: Array<ItemCompetenceResponseDto>,
    description: 'Item Competences',
    nullable: false,
    required: true,
  })
  @IsArray()
  @Type(() => ItemCompetenceResponseDto)
  readonly itemCompetences: Array<ItemCompetenceResponseDto>;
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

  @ApiProperty({
    enum: EvaluationStatusEnum,
    enumName: 'EvaluationStatusEnum',
    description: 'Evaluation Status',
    nullable: false,
    required: true,
  })
  readonly status: EvaluationStatusEnum;

  @ApiProperty({
    description: 'Evaluation Item Competences Array',
    nullable: false,
    required: true,
  })
  readonly competence: Array<EvaluationCompetences>;
}
