import { Module } from '@nestjs/common';
import { UsersService } from './services/users.service';
import { UsersController } from './controller/users.controller';
import { PrismaService } from '@database/prisma.service';
import { UsersRepository } from './repository/users.repository';
import { MailerService } from '@modules/mailer/services/mailer.service';
import { MessageTemplateOrganizationRepository } from '@modules/message-template-organization/repository/message-template-organization.repository';
import { EvaluationCyclesRepository } from '@modules/evaluation-cycles/repository/evaluation-cycle.repository';
import { IsEmailNotRegistered } from '@common/decorators/emailNotRegisteredRule.decorator';

@Module({
  controllers: [UsersController],
  providers: [
    UsersService,
    PrismaService,
    UsersRepository,
    EvaluationCyclesRepository,
    MailerService,
    MessageTemplateOrganizationRepository,
    IsEmailNotRegistered,
  ],
  exports: [UsersService],
})
export class UsersModule {}
