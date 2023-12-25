import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString } from 'class-validator';

export class OrganizationResponseDto {
  @ApiProperty({
    type: Number,
    description: 'Organization Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly id: number;

  @ApiProperty({
    type: String,
    description: 'Organization Name',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly name: string;
}
