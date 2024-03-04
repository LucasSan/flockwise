import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class PermissionGuard implements CanActivate {
  constructor(private reflector: Reflector) {}
  canActivate(context: ExecutionContext): Promise<boolean> | boolean {
    const permissions = this.reflector.get('permissions', context.getHandler());
    if (!permissions) {
      return true;
    }
    const request = context.switchToHttp().getRequest();
    const user = request.user;
    if (permissions.length === 1) {
      const found = user?.permissions.find(
        (item) => item.feature === permissions[0].feature,
      );
      if (found) {
        found.permission.some((item) =>
          item.includes(permissions[0].permissions),
        );
        return true;
      }
      return false;
    }
    return user?.permissions.includes(permissions);
  }
}
