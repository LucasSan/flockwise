import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { MessageTemplateEnum } from '@prisma/client';
import { EvaluationCreatedEvent } from '../events/evaluation-created.event';
import { MailerService } from '@modules/mailer/services/mailer.service';
import { UserNotificationRepository } from '@modules/user-notification/repository/user-notification.repository';

@Injectable()
export class EvaluationCreatedListener {
  private readonly logger = new Logger(EvaluationCreatedListener.name);

  constructor(
    private readonly mailerService: MailerService,
    private readonly userNotificationRepository: UserNotificationRepository,
  ) {}

  @OnEvent('evaluation.created', { async: true })
  async handleEvaluationCreated(event: EvaluationCreatedEvent): Promise<void> {
    try {
      await this.userNotificationRepository.create({
        userId: event.evaluatorId,
        template: MessageTemplateEnum.NEW_EVALUATION,
        isRead: false,
      });
    } catch (err) {
      this.logger.error({ err }, 'Failed to create evaluation notification');
    }

    try {
      await this.mailerService.sendMail({
        organizationId: event.organizationId,
        messageType: MessageTemplateEnum.NEW_EVALUATION,
        placeholderReplacements: { name: event.userName },
        recipients: [{ address: event.userEmail, name: event.userName }],
      });
    } catch (err) {
      this.logger.error({ err }, 'Failed to send evaluation created email');
    }
  }
}
