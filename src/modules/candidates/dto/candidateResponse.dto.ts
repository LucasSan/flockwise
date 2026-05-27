import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class SocialProfileResponseDto {
  @ApiProperty({ type: Number }) readonly id: number;
  @ApiProperty({ type: String }) readonly platform: string;
  @ApiProperty({ type: String }) readonly url: string;
  @ApiPropertyOptional({ type: String }) readonly username?: string;
}

export class CultureFitScoreResponseDto {
  @ApiProperty({ type: Number }) readonly id: number;
  @ApiProperty() readonly overall: number;
  @ApiProperty() readonly breakdown: Record<string, unknown>;
  @ApiProperty({ type: String }) readonly updatedAt: string;
}

export class CandidateReferralReferrerDto {
  @ApiProperty({ type: Number }) readonly id: number;
  @ApiProperty({ type: String }) readonly name: string;
}

export class CandidateReferralDto {
  @ApiProperty({ type: Number }) readonly id: number;
  @ApiProperty({ type: String }) readonly jobTitle: string;
  @ApiProperty({ type: String }) readonly status: string;
  @ApiProperty({ type: CandidateReferralReferrerDto }) readonly referrer: CandidateReferralReferrerDto;
}

export class CandidateResponseDto {
  @ApiProperty({ type: Number }) readonly id: number;
  @ApiProperty({ type: String }) readonly name: string;
  @ApiProperty({ type: String }) readonly email: string;
  @ApiPropertyOptional({ type: String }) readonly phone?: string;
  @ApiPropertyOptional({ type: String }) readonly cvUrl?: string;
  @ApiPropertyOptional({ type: String }) readonly notes?: string;
  @ApiProperty({ type: Boolean }) readonly socialAnalysisConsent: boolean;
  @ApiPropertyOptional({ type: String }) readonly consentGrantedAt?: string;
  @ApiProperty({ type: String }) readonly createdAt: string;
  @ApiProperty({ type: String }) readonly updatedAt: string;
  @ApiPropertyOptional({ type: [SocialProfileResponseDto] }) readonly socialProfiles?: SocialProfileResponseDto[];
  @ApiPropertyOptional({ type: CultureFitScoreResponseDto }) readonly cultureFitScore?: CultureFitScoreResponseDto;
  @ApiPropertyOptional({ type: [CandidateReferralDto] }) readonly referrals?: CandidateReferralDto[];
}
