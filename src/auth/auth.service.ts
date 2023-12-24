import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from '../modules/users/entities/user.entity';
import { UsersService } from '../modules/users/services/users.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly userService: UsersService,
  ) {}

  async login(user: User) {
    const payload = {
      email: user.email,
      name: user.name,
      organizationId: user.organizationId,
      role: user.roles.name,
      departmentId: user.departmentId,
      perfilId: user.perfilId,
      permissions: user.permissions,
    };

    return {
      access_token: this.jwtService.sign(payload),
      userData: payload,
    };
  }

  async validateUser(email: string, password: string) {
    const user = await this.userService.findOneByEmail({ email });

    if (user) {
      const isPasswordValid = await bcrypt.compare(password, user.password);

      if (isPasswordValid) {
        const permissions = await this.userService.getPermissionsByUserId({
          id: user.id,
        });
        const listPermissions = permissions.UserPerfil.perfilPermissions.map(
          (perfilPermission) =>
            perfilPermission.permissionFeature.permission.name,
        );
        return {
          ...user,
          permissions: listPermissions,
          password: undefined,
        };
      }
    }

    throw new Error('Email address or password provided is incorrect.');
  }

  async me(token: string) {
    const formatToken = token.replace('Bearer ', '');
    const user = this.jwtService.decode(formatToken);
    return {
      userData: user,
    };
  }
}
