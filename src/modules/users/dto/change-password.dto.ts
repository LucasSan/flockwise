import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString } from 'class-validator';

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

  @ApiProperty({
    type: Number,
    description: 'User Id',
    nullable: true,
    required: false,
  })
  @IsOptional()
  @IsNumber()
  readonly userId?: number;
}
