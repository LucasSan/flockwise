import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class RedemptionUserDto {
  @ApiProperty({ type: Number }) readonly id: number;
  @ApiProperty({ type: String }) readonly name: string;
  @ApiProperty({ type: String }) readonly email: string;
}

export class RedemptionProductDto {
  @ApiProperty({ type: Number }) readonly id: number;
  @ApiProperty({ type: String }) readonly name: string;
  @ApiPropertyOptional({ type: String }) readonly imageUrl?: string;
  @ApiProperty({ type: Number }) readonly pointsCost: number;
}

export class RewardRedemptionResponseDto {
  @ApiProperty({ type: Number }) readonly id: number;
  @ApiProperty({ type: Number }) readonly pointsUsed: number;
  @ApiProperty({ type: String }) readonly status: string;
  @ApiPropertyOptional({ type: String }) readonly deliveryInfo?: string;
  @ApiProperty({ type: String }) readonly createdAt: string;
  @ApiProperty({ type: String }) readonly updatedAt: string;
  @ApiProperty({ type: RedemptionUserDto }) readonly user: RedemptionUserDto;
  @ApiProperty({ type: RedemptionProductDto }) readonly product: RedemptionProductDto;
}
