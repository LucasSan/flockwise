import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString, Max, Min } from 'class-validator';

export class CreateInterviewFeedbackDto {
  @ApiProperty({ type: Number, description: 'Interviewer user ID' })
  @IsInt()
  readonly interviewerId: number;

  @ApiProperty({ type: Number, description: 'Hiring stage ID this feedback belongs to' })
  @IsInt()
  readonly stageId: number;

  @ApiPropertyOptional({ type: String, description: 'Interviewer opinion / notes' })
  @IsString()
  @IsOptional()
  readonly comment?: string;

  @ApiPropertyOptional({ type: Number, description: 'Score from 0 to 10', minimum: 0, maximum: 10 })
  @IsInt()
  @Min(0)
  @Max(10)
  @IsOptional()
  readonly score?: number;
}

export class UpdateInterviewFeedbackDto {
  @ApiPropertyOptional({ type: String, description: 'Interviewer opinion / notes' })
  @IsString()
  @IsOptional()
  readonly comment?: string;

  @ApiPropertyOptional({ type: Number, description: 'Score from 0 to 10', minimum: 0, maximum: 10 })
  @IsInt()
  @Min(0)
  @Max(10)
  @IsOptional()
  readonly score?: number;
}
