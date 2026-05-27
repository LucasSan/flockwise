import { Module } from '@nestjs/common';
import { InterviewFeedbackController } from './controller/interview-feedback.controller';
import { InterviewFeedbackService } from './services/interview-feedback.service';
import { InterviewFeedbackRepository } from './repository/interview-feedback.repository';

@Module({
  controllers: [InterviewFeedbackController],
  providers: [InterviewFeedbackService, InterviewFeedbackRepository],
})
export class InterviewFeedbackModule {}
