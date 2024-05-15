import { MessageTemplateEnum } from '@prisma/client';
import { Address } from 'nodemailer/lib/mailer';

export type SendEmailDto = {
  organizationId: number;
  messageType: MessageTemplateEnum;
  from?: Address;
  recipients: Array<Address>;
  placeholderReplacements?: Record<string, string>;
};
