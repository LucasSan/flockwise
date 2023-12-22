import { ApiProperty } from '@nestjs/swagger';
import { IsNumber } from 'class-validator';

export class PermissionFeatureDto {
  @ApiProperty({
    type: Number,
    description: 'Permission Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly permissionId: number;

  @ApiProperty({
    type: Number,
    description: 'Feature Id',
    nullable: false,
    required: true,
  })
  @IsNumber()
  readonly featureId: number;
}
