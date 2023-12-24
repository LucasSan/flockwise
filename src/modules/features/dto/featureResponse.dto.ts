import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString } from 'class-validator';

export class FeatureResponseDto {
  @ApiProperty({
    type: String,
    description: 'Feature name',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly name: string;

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
