import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class PermissionGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredPermissions = this.reflector.get<
      Array<{ feature: string; permissions: string[] }>
    >('permissions', context.getHandler());

    if (!requiredPermissions || requiredPermissions.length === 0) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (!user?.permissions) {
      throw new ForbiddenException('No permissions found');
    }

    // god and admin profiles bypass permission checks (mirrors frontend ACL behaviour)
    const perfilName = user.perfilName?.toLowerCase();
    if (perfilName === 'god' || perfilName === 'admin') {
      return true;
    }

    const hasAllPermissions = requiredPermissions.every((required) => {
      const userFeature = user.permissions.find(
        (item) => item.feature === required.feature,
      );
      if (!userFeature) {
        return false;
      }
      return required.permissions.every((perm) =>
        userFeature.permission.includes(perm),
      );
    });

    if (!hasAllPermissions) {
      throw new ForbiddenException('Insufficient permissions');
    }

    return true;
  }
}
