import { PartialType } from '@nestjs/mapped-types';
import { CreateUserPerfilDto } from './create-user-perfil.dto';

export class UpdateUserPerfilDto extends PartialType(CreateUserPerfilDto) {
  name: string;
  organizationId: number;
}
