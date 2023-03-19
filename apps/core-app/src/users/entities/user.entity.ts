import { Role } from '../../roles/entities/role.entity';

export class User {
  name: string;
  email: string;
  password: string;
  image: string;
  organizationId: number;
  departmentId: number;
  roleId: number;
  perfilId: number;
  permissions: string[];
  Roles: Role;
}
