import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsEmail,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CandidateDto {
  @ApiProperty({ type: String, description: 'Full name', required: true })
  @IsString()
  @MaxLength(150)
  readonly name: string;

  @ApiProperty({ type: String, description: 'Email address', required: true })
  @IsEmail()
  @MaxLength(150)
  readonly email: string;

  @ApiPropertyOptional({ type: String, description: 'Phone number' })
  @IsString()
  @IsOptional()
  @MaxLength(30)
  readonly phone?: string;

  @ApiPropertyOptional({ type: String, description: 'URL to uploaded CV/resume' })
  @IsString()
  @IsOptional()
  @MaxLength(500)
  readonly cvUrl?: string;

  @ApiPropertyOptional({ type: String, description: 'Recruiter notes' })
  @IsString()
  @IsOptional()
  readonly notes?: string;

  @ApiPropertyOptional({ type: Boolean, description: 'Candidate consented to social media analysis' })
  @IsBoolean()
  @IsOptional()
  readonly socialAnalysisConsent?: boolean;
}
