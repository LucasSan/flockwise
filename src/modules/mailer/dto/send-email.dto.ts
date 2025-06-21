import { MessageTemplateEnum } from '@prisma/client';
import { Address } from 'nodemailer/lib/mailer';
import {
  IsArray,
  IsEnum,
  IsNumber,
  IsObject,
  IsOptional,
} from 'class-validator';

export class SendEmailDto {
  @IsNumber()
  organizationId: number;

  @IsEnum(MessageTemplateEnum)
  messageType: MessageTemplateEnum;

  @IsOptional()
  from?: Address;

  @IsArray()
  recipients: Array<Address>;

  @IsOptional()
  @IsObject()
  placeholderReplacements?: Record<string, string>;
}
