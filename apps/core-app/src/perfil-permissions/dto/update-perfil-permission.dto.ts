import { PartialType } from '@nestjs/mapped-types';
import { CreatePerfilPermissionDto } from './create-perfil-permission.dto';

export class UpdatePerfilPermissionDto extends PartialType(
  CreatePerfilPermissionDto,
) {
  userId: number;
  permissionId: number;
}
