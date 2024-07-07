import { ApiProperty } from '@nestjs/swagger';
import {
  IsArray,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class EvaluationItemCompetenceDto {
  @ApiProperty({
    type: Number,
    description: 'Evaluation ID',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly evaluationId: number;

  @ApiProperty({
    type: Number,
    description: 'Item Competence ID',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly itemCompetenceId: number;

  @ApiProperty({
    type: Number,
    description: 'Score Range ID',
    nullable: true,
    required: false,
  })
  @IsNumber()
  @IsOptional()
  readonly scoreRangeId?: number;
}

export class EvaluationItemCompetenceUpdateDto {
  @ApiProperty({
    type: Number,
    description: 'Evaluation ID',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly evaluationId: number;

  @ApiProperty({
    type: Number,
    description: 'User Evaluated ID',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly userEvaluatedId: number;

  @ApiProperty({
    type: Number,
    description: 'Evaluation Cycle ID',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly evaluationCycleId: number;

  @ApiProperty({
    type: Number,
    description: 'Evaluation Type ID',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly evaluationTypeId: number;

  @ApiProperty({
    type: String,
    description: 'Evaluation Type Name',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly evaluationTypeName: string;

  @ApiProperty({
    type: Array,
    description: 'User Evaluated ID',
    nullable: false,
    required: true,
    isArray: true,
  })
  @IsArray()
  readonly scores: Array<{ itemCompetenceId: number; scoreRangeId?: number }>;

  @ApiProperty({
    type: String,
    description: 'Evaluated strength',
    nullable: true,
    required: false,
  })
  @IsString()
  @IsOptional()
  @MaxLength(1500)
  readonly strength?: string;

  @ApiProperty({
    type: String,
    description: 'Evaluated improvement',
    nullable: true,
    required: false,
  })
  @IsString()
  @IsOptional()
  @MaxLength(1500)
  readonly improvement?: string;
}
