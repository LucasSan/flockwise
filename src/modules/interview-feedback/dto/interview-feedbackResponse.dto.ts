import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class InterviewerDto {
  @ApiProperty({ type: Number }) readonly id: number;
  @ApiProperty({ type: String }) readonly name: string;
}

export class FeedbackStageDto {
  @ApiProperty({ type: Number }) readonly id: number;
  @ApiProperty({ type: String }) readonly name: string;
}

export class InterviewFeedbackResponseDto {
  @ApiProperty({ type: Number }) readonly id: number;
  @ApiProperty({ type: Number }) readonly applicationId: number;
  @ApiProperty({ type: Number }) readonly stageId: number;
  @ApiPropertyOptional({ type: String }) readonly comment?: string;
  @ApiPropertyOptional({ type: Number }) readonly score?: number;
  @ApiProperty({ type: String }) readonly createdAt: string;
  @ApiProperty({ type: String }) readonly updatedAt: string;
  @ApiProperty({ type: InterviewerDto }) readonly interviewer: InterviewerDto;
  @ApiProperty({ type: FeedbackStageDto }) readonly stage: FeedbackStageDto;
}
