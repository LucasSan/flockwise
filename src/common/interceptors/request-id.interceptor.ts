import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class RequestIdInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const request = context.switchToHttp().getRequest();
    const reply = context.switchToHttp().getResponse();
    const requestId = request.id ?? 'unknown';

    reply.header('x-request-id', requestId);

    return next.handle().pipe(
      tap(() => {
        request.log?.info({ requestId }, 'request completed');
      }),
    );
  }
}
