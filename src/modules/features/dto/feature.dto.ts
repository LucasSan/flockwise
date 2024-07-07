import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class FeatureDto {
  @ApiProperty({
    type: String,
    description: 'Feature name',
    nullable: false,
    required: true,
  })
  @IsString()
  @MaxLength(191)
  @MinLength(3)
  readonly name: string;

  @ApiProperty({
    type: Number,
    description: 'Organization Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly organizationId: number;

  @ApiProperty({
    type: Boolean,
    description: 'Feature is Active',
    nullable: false,
    required: true,
    default: true,
  })
  @IsBoolean()
  @IsOptional()
  readonly isActive?: boolean;
}
