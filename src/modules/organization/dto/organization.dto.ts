import { ApiProperty } from '@nestjs/swagger';
import { IsString, MaxLength, MinLength } from 'class-validator';

export class OrganizationDto {
  @ApiProperty({
    type: String,
    description: 'Organization Name',
    nullable: false,
    required: true,
  })
  @IsString()
  @MaxLength(191)
  @MinLength(3)
  readonly name: string;
}
