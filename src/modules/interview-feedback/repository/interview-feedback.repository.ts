import { ConflictException, Injectable } from '@nestjs/common';
import { InterviewFeedback, Prisma } from '@prisma/client';
import { PrismaService } from '@database/prisma.service';
import { User } from '@modules/users/entities/user.entity';
import { CreateInterviewFeedbackDto, UpdateInterviewFeedbackDto } from '../dto/interview-feedback.dto';
import { InterviewFeedbackResponseDto } from '../dto/interview-feedbackResponse.dto';

const FEEDBACK_SELECT = {
  id: true,
  applicationId: true,
  stageId: true,
  comment: true,
  score: true,
  createdAt: true,
  updatedAt: true,
  interviewer: { select: { id: true, name: true } },
  stage: { select: { id: true, name: true } },
} satisfies Prisma.InterviewFeedbackSelect;

@Injectable()
export class InterviewFeedbackRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(
    applicationId: number,
    dto: CreateInterviewFeedbackDto,
    user: User,
  ): Promise<InterviewFeedback> {
    const existing = await this.prisma.interviewFeedback.findFirst({
      where: {
        applicationId,
        interviewerId: dto.interviewerId,
        stageId: dto.stageId,
        organizationId: user.organizationId,
      },
    });
    if (existing) {
      throw new ConflictException('This interviewer is already assigned to this stage');
    }

    return this.prisma.interviewFeedback.create({
      data: {
        applicationId,
        interviewerId: dto.interviewerId,
        stageId: dto.stageId,
        organizationId: user.organizationId,
        comment: dto.comment,
        score: dto.score,
      },
    });
  }

  async findAll(
    applicationId: number,
    user: User,
  ): Promise<InterviewFeedbackResponseDto[]> {
    return this.prisma.interviewFeedback.findMany({
      select: FEEDBACK_SELECT,
      where: { applicationId, organizationId: user.organizationId },
      orderBy: [{ stageId: 'asc' }, { createdAt: 'asc' }],
    }) as unknown as Promise<InterviewFeedbackResponseDto[]>;
  }

  async findOne(
    id: number,
    user: User,
  ): Promise<InterviewFeedbackResponseDto | null> {
    return this.prisma.interviewFeedback.findFirst({
      select: FEEDBACK_SELECT,
      where: { id, organizationId: user.organizationId },
    }) as unknown as Promise<InterviewFeedbackResponseDto | null>;
  }

  async update(
    id: number,
    dto: UpdateInterviewFeedbackDto,
    user: User,
  ): Promise<InterviewFeedback> {
    return this.prisma.interviewFeedback.update({
      where: { id, organizationId: user.organizationId },
      data: { comment: dto.comment, score: dto.score },
    });
  }

  async delete(id: number, user: User): Promise<void> {
    await this.prisma.interviewFeedback.delete({
      where: { id, organizationId: user.organizationId },
    });
  }
}
