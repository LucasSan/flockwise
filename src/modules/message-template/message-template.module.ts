import { Module } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { MessageTemplateController } from './controller/message-template.controller';
import { MessageTemplateService } from './services/message-template.service';
import { MessageTemplateRepository } from './repository/message-template.repository';

@Module({
  controllers: [MessageTemplateController],
  providers: [MessageTemplateService, PrismaService, MessageTemplateRepository],
})
export class MessageTemplateModule {}
