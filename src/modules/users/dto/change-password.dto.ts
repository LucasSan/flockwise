import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class ChangePasswordDto {
  @ApiProperty({
    type: String,
    description: 'New Password',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly password: string;

  @ApiProperty({
    type: String,
    description: 'Confirm New Password',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly confirmPassword: string;
}
