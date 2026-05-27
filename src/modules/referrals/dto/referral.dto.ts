import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsEnum, IsOptional, IsString, MaxLength } from 'class-validator';
import { ReferralStatusEnum } from '@prisma/client';

export class CreateReferralDto {
  @ApiProperty({ type: String, description: "Candidate's full name" })
  @IsString()
  @MaxLength(150)
  readonly candidateName: string;

  @ApiProperty({ type: String, description: "Candidate's email address" })
  @IsEmail()
  @MaxLength(255)
  readonly candidateEmail: string;

  @ApiProperty({ type: String, description: 'Position or job title being referred to' })
  @IsString()
  @MaxLength(200)
  readonly jobTitle: string;

  @ApiPropertyOptional({ type: String, description: 'URL to candidate CV/resume' })
  @IsString()
  @IsOptional()
  @MaxLength(500)
  readonly cvUrl?: string;
}

export class UpdateReferralStatusDto {
  @ApiProperty({ enum: ReferralStatusEnum })
  @IsEnum(ReferralStatusEnum)
  readonly status: ReferralStatusEnum;
}
