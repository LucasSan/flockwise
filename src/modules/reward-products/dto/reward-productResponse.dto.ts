import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class RewardProductResponseDto {
  @ApiProperty({ type: Number }) readonly id: number;
  @ApiProperty({ type: String }) readonly name: string;
  @ApiPropertyOptional({ type: String }) readonly description?: string;
  @ApiPropertyOptional({ type: String }) readonly imageUrl?: string;
  @ApiProperty({ type: Number }) readonly pointsCost: number;
  @ApiProperty({ type: Boolean }) readonly isActive: boolean;
  @ApiPropertyOptional({ type: Number }) readonly stock?: number;
  @ApiProperty({ type: String }) readonly createdAt: string;
  @ApiProperty({ type: String }) readonly updatedAt: string;
}
