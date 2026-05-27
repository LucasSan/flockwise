import { Roles } from '@prisma/client';

export class User {
  id: number;
  name: string;
  email: string;
  password: string;
  image: string;
  organizationId: number;
  departmentId: number;
  roleId: number;
  perfilId: number;
  perfilName: string | null;
  permissions: string[];
  roles: Roles;
  isFirstLogin: boolean;
}
