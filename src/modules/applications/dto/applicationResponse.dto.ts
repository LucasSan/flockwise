import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { InterviewFeedbackResponseDto } from '@modules/interview-feedback/dto/interview-feedbackResponse.dto';

export class ApplicationCandidateDto {
  @ApiProperty({ type: Number }) readonly id: number;
  @ApiProperty({ type: String }) readonly name: string;
  @ApiProperty({ type: String }) readonly email: string;
  @ApiPropertyOptional({ type: String }) readonly cvUrl?: string;
}

export class ApplicationStageDto {
  @ApiProperty({ type: Number }) readonly id: number;
  @ApiProperty({ type: String }) readonly name: string;
  @ApiProperty({ type: String }) readonly color: string;
  @ApiProperty({ type: Number }) readonly order: number;
}

export class ApplicationRecruiterDto {
  @ApiProperty({ type: Number }) readonly id: number;
  @ApiProperty({ type: String }) readonly name: string;
}

export class ApplicationResponseDto {
  @ApiProperty({ type: Number }) readonly id: number;
  @ApiProperty({ type: String }) readonly status: string;
  @ApiPropertyOptional({ type: String }) readonly tags?: string;
  @ApiProperty({ type: String }) readonly createdAt: string;
  @ApiProperty({ type: String }) readonly updatedAt: string;
  @ApiProperty({ type: ApplicationCandidateDto }) readonly candidate: ApplicationCandidateDto;
  @ApiProperty({ type: ApplicationStageDto }) readonly currentStage: ApplicationStageDto;
  @ApiProperty({ type: ApplicationRecruiterDto }) readonly recruiter: ApplicationRecruiterDto;
  @ApiProperty({ type: [InterviewFeedbackResponseDto] }) readonly interviewFeedbacks: InterviewFeedbackResponseDto[];
}
