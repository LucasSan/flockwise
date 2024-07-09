import { Injectable, UseGuards } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from '../modules/users/entities/user.entity';
import { UsersService } from '../modules/users/services/users.service';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly userService: UsersService,
  ) {}

  @UseGuards(AuthGuard('jwt'))
  async login(user: User) {
    const payload = {
      id: user.id,
      email: user.email,
      name: user.name,
      organizationId: user.organizationId,
      role: user.roles.name,
      departmentId: user.departmentId,
      perfilId: user.perfilId,
      isFirstLogin: user.isFirstLogin,
      permissions: user.permissions,
    };
    return {
      access_token: this.jwtService.sign(payload),
      userData: payload,
    };
  }

  async validateUser(email: string, password: string) {
    const user = await this.userService.findOneByEmail({
      email,
      isActive: true,
    });

    if (user) {
      const isPasswordValid = await bcrypt.compare(password, user.password);

      if (isPasswordValid) {
        const permissions = await this.userService.getPermissionsByUserId({
          id: user.id,
        });

        const listPermissions = [];
        for (const perfilPermission of permissions.UserPerfil
          .perfilPermissions) {
          const featurePermission = listPermissions.find(
            (feature) =>
              feature.feature ===
              perfilPermission.permissionFeature.feature.name,
          );
          if (!featurePermission) {
            listPermissions.push({
              feature: perfilPermission.permissionFeature.feature.name,
              permission: [perfilPermission.permissionFeature.permission.name],
            });
            continue;
          }
          if (featurePermission) {
            featurePermission.permission.push(
              perfilPermission.permissionFeature.permission.name,
            );
          }
        }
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
    if (!token) return null;
    const formatToken = token.replace('Bearer ', '');
    const user = this.jwtService.decode(formatToken);
    return {
      userData: user,
    };
  }
}
