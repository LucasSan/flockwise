import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsInt, IsOptional, IsString, MaxLength } from 'class-validator';
import { RedemptionStatusEnum } from '@prisma/client';

export class CreateRedemptionDto {
  @ApiProperty({ type: Number, description: 'Product to redeem' })
  @IsInt()
  readonly productId: number;

  @ApiPropertyOptional({ type: String, description: 'Delivery address or instructions' })
  @IsString()
  @MaxLength(500)
  @IsOptional()
  readonly deliveryInfo?: string;
}

export class UpdateRedemptionStatusDto {
  @ApiProperty({ enum: RedemptionStatusEnum })
  @IsEnum(RedemptionStatusEnum)
  readonly status: RedemptionStatusEnum;
}
