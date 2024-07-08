import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class ChangePasswordDto {
  @ApiProperty({
    type: String,
    description: 'New Password',
    nullable: false,
    required: true,
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  @MaxLength(191)
  readonly password: string;

  @ApiProperty({
    type: String,
    description: 'Confirm New Password',
    nullable: false,
    required: true,
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  @MaxLength(191)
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
