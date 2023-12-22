import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class OrganizationDto {
  @ApiProperty({
    type: String,
    description: 'Organization Name',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly name: string;
}
