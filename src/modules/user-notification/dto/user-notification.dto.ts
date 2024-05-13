import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNumber, IsOptional, IsString } from 'class-validator';

export enum UserNotificationMessageTypeEnum {
  NEW_EVALUATION = 'New Evaluation',
}

export class UserNotificationDto {
  @ApiProperty({
    type: Number,
    description: 'User Notification User Id',
    nullable: true,
    required: false,
  })
  @IsNumber()
  @IsOptional()
  readonly userId?: number;

  @ApiProperty({
    type: String,
    description: 'User Notification Template',
    nullable: true,
    required: false,
  })
  @IsString()
  @IsOptional()
  readonly template?: string;

  @ApiProperty({
    type: Number,
    description: 'User Notification TemplateId',
    nullable: true,
    required: false,
  })
  @IsNumber()
  @IsOptional()
  readonly messageTemplateOrganizationId?: number;

  @ApiProperty({
    type: Boolean,
    description: 'User Notification isRead',
    nullable: false,
    required: true,
  })
  @IsBoolean()
  readonly isRead: boolean;
}
