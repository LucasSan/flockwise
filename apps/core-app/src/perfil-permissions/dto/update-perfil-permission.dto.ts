import { PartialType } from '@nestjs/mapped-types';
import { CreatePerfilPermissionDto } from './create-perfil-permission.dto';

export class UpdatePerfilPermissionDto extends PartialType(
  CreatePerfilPermissionDto,
) {
  id: number;
  name: string;
  permission: string[];
}
