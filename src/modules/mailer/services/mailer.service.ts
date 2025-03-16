import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import { SendEmailDto } from '../interface/mail.interface';
import Mail from 'nodemailer/lib/mailer';
import { MessageTemplateOrganizationRepository } from '@modules/message-template-organization/repository/message-template-organization.repository';
import { MessageTemplateEnum, MessageTypeEnum } from '@prisma/client';

@Injectable()
export class MailerService {
  constructor(
    private readonly configService: ConfigService,
    private readonly messageTemplateOrganizationRepository: MessageTemplateOrganizationRepository,
  ) {}

  mailTransport() {
    const transporter = nodemailer.createTransport({
      host: this.configService.get<string>('MAIL_HOST'),
      port: this.configService.get<number>('MAIL_POST'),
      secure: false, // use SSL
      auth: {
        user: this.configService.get<string>('MAIL_USER'),
        pass: this.configService.get<string>('MAIL_PASSWORD'),
      },
    });
    return transporter;
  }

  template(html: string, replacements: Record<string, string>) {
    return html.replace(/%(\w*)%/g, function (m, key) {
      return replacements.hasOwnProperty(key) ? replacements[key] : '';
    });
  }

  async getMessageTemplate(
    organizationId: number,
    messageType: MessageTemplateEnum,
  ) {
    return this.messageTemplateOrganizationRepository.findAll({
      organizationId: organizationId,
      isActive: true,
      messageTemplate: {
        name: messageType,
        messageType: {
          name: MessageTypeEnum.EMAIL,
        },
      },
    });
  }

  async sendMail(data: SendEmailDto) {
    const messageTemplate = await this.getMessageTemplate(
      data.organizationId,
      data.messageType,
    );
    const html = data.placeholderReplacements
      ? this.template(
          messageTemplate.data[0].messageTemplate.message,
          data.placeholderReplacements,
        )
      : messageTemplate.data[0].messageTemplate.message;
    const mailOptions: Mail.Options = {
      from: data.from ?? {
        name: this.configService.get<string>('APP_NAME'),
        address: this.configService.get<string>('DEFAULT_MAIL_FROM'),
      },
      to: data.recipients.map((recipient) => recipient.address).join(','),
      subject: messageTemplate.data[0].messageTemplate.subject,
      html,
    };
    // const transporter = this.mailTransport();
    // return transporter.sendMail(mailOptions);
  }
}
