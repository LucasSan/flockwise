import { FeatureResponseDto } from '@modules/features/dto/featureResponse.dto';
import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNumber, IsString } from 'class-validator';

export class PermissionResponseDto {
  @ApiProperty({
    type: Number,
    description: 'Permission Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly id: number;

  @ApiProperty({
    type: String,
    description: 'Permission Name',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly name: string;

  @ApiProperty({
    type: String,
    description: 'Permission Description',
    nullable: false,
    required: true,
  })
  @IsString()
  readonly description: string;

  @ApiProperty({
    type: [FeatureResponseDto],
    description: 'Feature Object',
    nullable: false,
    required: true,
  })
  @IsArray({ message: 'Features must be an array' })
  readonly features: Array<FeatureResponseDto>;
}
