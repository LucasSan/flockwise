import { PartialType } from '@nestjs/mapped-types';
import { CreatePermissionFeatureDto } from './create-permission-feature.dto';

export class UpdatePermissionFeatureDto extends PartialType(
  CreatePermissionFeatureDto,
) {
  permissionId: number;
  featureId: number;
}
