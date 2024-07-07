import { ApiProperty } from '@nestjs/swagger';
import { MessageTemplateEnum } from '@prisma/client';
import {
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class MessageTemplateDto {
  @ApiProperty({
    type: Number,
    description: 'Message Type Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly messageTypeId: number;

  @ApiProperty({
    enum: MessageTemplateEnum,
    enumName: 'MessageTemplateEnum',
    description: 'Message Template Name',
    nullable: false,
    required: true,
  })
  @IsEnum(MessageTemplateEnum)
  readonly name: MessageTemplateEnum;

  @ApiProperty({
    type: String,
    description: 'Message Template Message',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly message: string;

  @ApiProperty({
    type: String,
    description: 'Message Template Subject',
    nullable: true,
    required: false,
  })
  @IsOptional()
  @IsString()
  @MaxLength(191)
  readonly subject: string;
}
