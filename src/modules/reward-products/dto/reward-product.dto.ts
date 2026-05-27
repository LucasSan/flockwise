import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsInt, IsOptional, IsString, MaxLength, Min } from 'class-validator';

export class CreateRewardProductDto {
  @ApiProperty({ type: String })
  @IsString()
  @MaxLength(150)
  readonly name: string;

  @ApiPropertyOptional({ type: String })
  @IsString()
  @IsOptional()
  readonly description?: string;

  @ApiPropertyOptional({ type: String })
  @IsString()
  @IsOptional()
  @MaxLength(500)
  readonly imageUrl?: string;

  @ApiProperty({ type: Number, description: 'Points cost to redeem this product' })
  @IsInt()
  @Min(1)
  readonly pointsCost: number;

  @ApiPropertyOptional({ type: Boolean, default: true })
  @IsBoolean()
  @IsOptional()
  readonly isActive?: boolean;

  @ApiPropertyOptional({ type: Number, description: 'Available stock. Null means unlimited.' })
  @IsInt()
  @Min(0)
  @IsOptional()
  readonly stock?: number;
}

export class UpdateRewardProductDto {
  @ApiPropertyOptional({ type: String })
  @IsString()
  @MaxLength(150)
  @IsOptional()
  readonly name?: string;

  @ApiPropertyOptional({ type: String })
  @IsString()
  @IsOptional()
  readonly description?: string;

  @ApiPropertyOptional({ type: String })
  @IsString()
  @MaxLength(500)
  @IsOptional()
  readonly imageUrl?: string;

  @ApiPropertyOptional({ type: Number })
  @IsInt()
  @Min(1)
  @IsOptional()
  readonly pointsCost?: number;

  @ApiPropertyOptional({ type: Boolean })
  @IsBoolean()
  @IsOptional()
  readonly isActive?: boolean;

  @ApiPropertyOptional({ type: Number })
  @IsInt()
  @Min(0)
  @IsOptional()
  readonly stock?: number;
}
