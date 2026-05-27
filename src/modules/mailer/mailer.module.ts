import { Module } from '@nestjs/common';
import { MailerService } from './services/mailer.service';
import { MailerController } from './controller/mailer.controller';
import { ConfigModule } from '@nestjs/config';
import { MessageTemplateOrganizationRepository } from '@modules/message-template-organization/repository/message-template-organization.repository';

@Module({
  imports: [ConfigModule],
  controllers: [MailerController],
  providers: [MailerService, MessageTemplateOrganizationRepository],
  exports: [MailerService],
})
export class MailerModule {}
