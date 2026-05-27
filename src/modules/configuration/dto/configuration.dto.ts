import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean } from 'class-validator';

export class ToggleFeatureDto {
  @ApiProperty()
  @IsBoolean()
  isActive: boolean;
}

export class FeatureConfigDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  name: string;

  @ApiProperty()
  isActive: boolean;
}

export class OrgConfigDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  name: string;

  @ApiProperty({ type: [FeatureConfigDto] })
  features: FeatureConfigDto[];
}
