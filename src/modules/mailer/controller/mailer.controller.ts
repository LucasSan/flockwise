import { Body, Controller, Post } from '@nestjs/common';
import { MailerService } from '../services/mailer.service';
import { SendEmailDto } from '../interface/mail.interface';

@Controller('mailer')
export class MailerController {
  constructor(private readonly mailerService: MailerService) {}

  @Post('/send-email')
  async sendMail(@Body() data: SendEmailDto) {
    return this.mailerService.sendMail(data);
  }
}
