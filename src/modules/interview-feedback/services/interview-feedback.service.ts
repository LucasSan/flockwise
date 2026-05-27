import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InterviewFeedback } from '@prisma/client';
import { User } from '@modules/users/entities/user.entity';
import { CreateInterviewFeedbackDto, UpdateInterviewFeedbackDto } from '../dto/interview-feedback.dto';
import { InterviewFeedbackResponseDto } from '../dto/interview-feedbackResponse.dto';
import { InterviewFeedbackRepository } from '../repository/interview-feedback.repository';

@Injectable()
export class InterviewFeedbackService {
  constructor(private readonly repository: InterviewFeedbackRepository) {}

  async create(
    applicationId: number,
    dto: CreateInterviewFeedbackDto,
    user: User,
  ): Promise<InterviewFeedbackResponseDto> {
    try {
      const feedback = await this.repository.create(applicationId, dto, user);
      return this.repository.findOne(feedback.id, user);
    } catch (err: any) {
      if (err?.code === 'P2002') {
        throw new ConflictException('This interviewer has already submitted feedback for this application');
      }
      throw err;
    }
  }

  async findAll(applicationId: number, user: User): Promise<InterviewFeedbackResponseDto[]> {
    return this.repository.findAll(applicationId, user);
  }

  async findOne(id: number, user: User): Promise<InterviewFeedbackResponseDto> {
    const feedback = await this.repository.findOne(id, user);
    if (!feedback) throw new NotFoundException('Interview feedback not found');
    return feedback;
  }

  async update(
    id: number,
    dto: UpdateInterviewFeedbackDto,
    user: User,
  ): Promise<InterviewFeedbackResponseDto> {
    await this.findOne(id, user);
    await this.repository.update(id, dto, user);
    return this.repository.findOne(id, user);
  }

  async delete(id: number, user: User): Promise<void> {
    await this.findOne(id, user);
    await this.repository.delete(id, user);
  }
}
