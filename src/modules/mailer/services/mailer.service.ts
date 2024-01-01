import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import { SendEmailDto } from '../interface/mail.interface';
import Mail from 'nodemailer/lib/mailer';

@Injectable()
export class MailerService {
  constructor(private readonly configService: ConfigService) {}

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

  async sendMail(data: SendEmailDto) {
    const html = data.placeholderReplacements
      ? this.template(data.html, data.placeholderReplacements)
      : data.html;
    const mailOptions: Mail.Options = {
      from: data.from ?? {
        name: this.configService.get<string>('APP_NAME'),
        address: this.configService.get<string>('DEFAULT_MAIL_FROM'),
      },
      to: data.recipients.map((recipient) => recipient.address).join(','),
      subject: data.subject,
      text: data.text,
      html,
    };
    const transporter = this.mailTransport();
    return transporter.sendMail(mailOptions);
  }
}
