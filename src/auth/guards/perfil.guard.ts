import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Observable } from 'rxjs';
import { isSuperUser } from '@common/enums/perfil.enum';

@Injectable()
export class PerfilGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): Promise<boolean> | boolean | Observable<boolean> {
    const request = context.switchToHttp().getRequest();
    const user = request.user;
    return isSuperUser(user.perfilName);
  }
}
