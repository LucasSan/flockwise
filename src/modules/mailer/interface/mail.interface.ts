import { Address } from 'nodemailer/lib/mailer';

export type SendEmailDto = {
  from?: Address;
  recipients: Array<Address>;
  subject: string;
  text?: string;
  html: string;
  placeholderReplacements?: Record<string, string>;
};
