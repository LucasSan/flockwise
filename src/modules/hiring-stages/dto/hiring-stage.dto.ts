import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';

export class HiringStageDto {
  @ApiProperty({ type: String, description: 'Stage name', required: true })
  @IsString()
  @MaxLength(100)
  @MinLength(1)
  readonly name: string;

  @ApiProperty({ type: Number, description: 'Display order (0-based)', required: true })
  @IsInt()
  @Min(0)
  readonly order: number;

  @ApiProperty({ type: String, description: 'Hex or named color, e.g. #3b82f6', required: true })
  @IsString()
  @MaxLength(20)
  readonly color: string;

  @ApiPropertyOptional({ type: Boolean, description: 'Whether stage is active' })
  @IsBoolean()
  @IsOptional()
  readonly isActive?: boolean;
}
