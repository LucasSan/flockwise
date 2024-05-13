import { Module } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { MessageTemplateOrganizationController } from './controller/message-template-organization.controller';
import { MessageTemplateOrganizationService } from './services/message-template-organization.service';
import { MessageTemplateOrganizationRepository } from './repository/message-template-organization.repository';

@Module({
  controllers: [MessageTemplateOrganizationController],
  providers: [
    MessageTemplateOrganizationService,
    PrismaService,
    MessageTemplateOrganizationRepository,
  ],
})
export class MessageTemplateOrganizationModule {}
