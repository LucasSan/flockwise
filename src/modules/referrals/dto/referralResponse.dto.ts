import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ReferralReferrerDto {
  @ApiProperty({ type: Number }) readonly id: number;
  @ApiProperty({ type: String }) readonly name: string;
  @ApiProperty({ type: String }) readonly email: string;
}

export class ReferralCandidateDto {
  @ApiProperty({ type: Number }) readonly id: number;
  @ApiProperty({ type: String }) readonly name: string;
  @ApiProperty({ type: String }) readonly email: string;
}

export class ReferralRewardDto {
  @ApiProperty({ type: Number }) readonly id: number;
  @ApiProperty({ type: Number }) readonly points: number;
  @ApiProperty({ type: String }) readonly rewardedAt: string;
}

export class ReferralResponseDto {
  @ApiProperty({ type: Number }) readonly id: number;
  @ApiProperty({ type: String }) readonly candidateName: string;
  @ApiProperty({ type: String }) readonly candidateEmail: string;
  @ApiProperty({ type: String }) readonly jobTitle: string;
  @ApiProperty({ type: String }) readonly status: string;
  @ApiProperty({ type: Number }) readonly pointsAwarded: number;
  @ApiPropertyOptional({ type: String }) readonly cvUrl?: string;
  @ApiProperty({ type: String }) readonly createdAt: string;
  @ApiProperty({ type: String }) readonly updatedAt: string;
  @ApiProperty({ type: ReferralReferrerDto }) readonly referrer: ReferralReferrerDto;
  @ApiPropertyOptional({ type: ReferralCandidateDto }) readonly candidate?: ReferralCandidateDto;
  @ApiProperty({ type: [ReferralRewardDto] }) readonly rewards: ReferralRewardDto[];
}
