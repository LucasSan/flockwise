import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNumber } from 'class-validator';

export class MessageTemplateOrganizationDto {
  @ApiProperty({
    type: Number,
    description: 'Message Template Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly messageTemplateId: number;

  @ApiProperty({
    type: Boolean,
    description: 'Is Active',
    nullable: false,
    required: true,
  })
  @IsBoolean()
  readonly isActive: boolean;

  @ApiProperty({
    type: Number,
    description: 'Organization Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly organizationId: number;
}
