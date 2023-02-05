import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';

export class UpdateUserDto extends PartialType(CreateUserDto) {
  name: string;
  email: string;
  image: string;
  organizationId: number;
  departmentId: number;
  roleId: number;
}
