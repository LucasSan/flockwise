import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class PermissionGuard implements CanActivate {
  constructor(private reflector: Reflector) {}
  canActivate(context: ExecutionContext): Promise<boolean> | boolean {
    const permissions = this.reflector.get('permissions', context.getHandler());
    console.log('permissions: ', permissions);
    if (!permissions) {
      return true;
    }
    const request = context.switchToHttp().getRequest();
    const user = request.user;
    if (permissions.length === 1) {
      return user?.permissions.includes(permissions[0]);
    }
    return user?.permissions.includes(permissions);
  }
}
