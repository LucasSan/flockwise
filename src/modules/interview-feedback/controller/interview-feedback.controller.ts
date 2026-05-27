import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  HttpCode,
} from '@nestjs/common';
import { ApiNoContentResponse, ApiResponse } from '@nestjs/swagger';
import { CurrentUser } from '@auth/decorators/current-user.decorator';
import { Permission } from '@auth/decorators/permission.decorator';
import { Features, Permissions } from '@common/constants/permissions.constants';
import { User } from '@modules/users/entities/user.entity';
import { RequiresFeature } from '@common/decorators/requires-feature.decorator';
import { InterviewFeedbackService } from '../services/interview-feedback.service';
import { CreateInterviewFeedbackDto, UpdateInterviewFeedbackDto } from '../dto/interview-feedback.dto';
import { InterviewFeedbackResponseDto } from '../dto/interview-feedbackResponse.dto';

@RequiresFeature('Interview Feedback')
@Controller('applications/:applicationId/interview-feedbacks')
export class InterviewFeedbackController {
  constructor(private readonly service: InterviewFeedbackService) {}

  @Post()
  @ApiResponse({ status: 201, type: InterviewFeedbackResponseDto })
  @Permission({ feature: Features.InterviewFeedback, permissions: [Permissions.InterviewFeedback.CREATE] })
  async create(
    @Param('applicationId', ParseIntPipe) applicationId: number,
    @Body() body: CreateInterviewFeedbackDto,
    @CurrentUser() user: User,
  ): Promise<InterviewFeedbackResponseDto> {
    return this.service.create(applicationId, body, user);
  }

  @Get()
  @ApiResponse({ status: 200, type: [InterviewFeedbackResponseDto] })
  @Permission({ feature: Features.InterviewFeedback, permissions: [Permissions.InterviewFeedback.LIST] })
  async findAll(
    @Param('applicationId', ParseIntPipe) applicationId: number,
    @CurrentUser() user: User,
  ): Promise<InterviewFeedbackResponseDto[]> {
    return this.service.findAll(applicationId, user);
  }

  @Get(':id')
  @ApiResponse({ status: 200, type: InterviewFeedbackResponseDto })
  @Permission({ feature: Features.InterviewFeedback, permissions: [Permissions.InterviewFeedback.LIST] })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: User,
  ): Promise<InterviewFeedbackResponseDto> {
    return this.service.findOne(id, user);
  }

  @Patch(':id')
  @ApiResponse({ status: 200, type: InterviewFeedbackResponseDto })
  @Permission({ feature: Features.InterviewFeedback, permissions: [Permissions.InterviewFeedback.UPDATE] })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateInterviewFeedbackDto,
    @CurrentUser() user: User,
  ): Promise<InterviewFeedbackResponseDto> {
    return this.service.update(id, body, user);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission({ feature: Features.InterviewFeedback, permissions: [Permissions.InterviewFeedback.DELETE] })
  async delete(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: User,
  ): Promise<void> {
    return this.service.delete(id, user);
  }
}
