import { Module } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { UserNotificationController } from './controller/user-notification.controller';
import { UserNotificationService } from './services/user-notification.service';
import { UserNotificationRepository } from './repository/user-notification.repository';
import { MessageTemplateRepository } from '@modules/message-template/repository/message-template.repository';
import { MessageTemplateOrganizationRepository } from '@modules/message-template-organization/repository/message-template-organization.repository';

@Module({
  controllers: [UserNotificationController],
  providers: [
    UserNotificationService,
    PrismaService,
    UserNotificationRepository,
    MessageTemplateRepository,
    MessageTemplateOrganizationRepository,
  ],
})
export class UserNotificationModule {}
