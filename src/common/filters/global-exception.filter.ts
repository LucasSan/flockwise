import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { FastifyReply, FastifyRequest } from 'fastify';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const reply = ctx.getResponse<FastifyReply>();
    const request = ctx.getRequest<FastifyRequest>();

    const statusCode =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const message =
      exception instanceof HttpException
        ? this.extractMessage(exception)
        : 'Internal server error';

    const code =
      exception instanceof HttpException
        ? exception.constructor.name.replace('Exception', '').toUpperCase()
        : 'INTERNAL_SERVER_ERROR';

    const requestId = (request as any).id ?? 'unknown';

    if (statusCode >= 500) {
      this.logger.error(
        { requestId, path: request.url, err: exception },
        'Unhandled exception',
      );
    } else {
      this.logger.warn(
        { requestId, path: request.url, statusCode, message },
        'HTTP exception',
      );
    }

    reply.status(statusCode).send({
      statusCode,
      code,
      message,
      timestamp: new Date().toISOString(),
      path: request.url,
      requestId,
    });
  }

  private extractMessage(exception: HttpException): string {
    const response = exception.getResponse();
    if (typeof response === 'string') return response;
    if (typeof response === 'object' && 'message' in response) {
      const msg = (response as any).message;
      return Array.isArray(msg) ? msg.join('; ') : String(msg);
    }
    return exception.message;
  }
}
