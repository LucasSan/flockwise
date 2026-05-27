import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { IS_PUBLIC_KEY } from '../decorators/is-public.decorator';
import { ALLOW_FIRST_LOGIN_KEY } from '../decorators/allow-first-login.decorator';

@Injectable()
export class FirstLoginGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) return true;

    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (!user?.isFirstLogin) return true;

    const allowFirstLogin = this.reflector.getAllAndOverride<boolean>(
      ALLOW_FIRST_LOGIN_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!allowFirstLogin) {
      throw new ForbiddenException('PASSWORD_CHANGE_REQUIRED');
    }

    return true;
  }
}
