import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional } from 'class-validator';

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
