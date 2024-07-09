import { LoginRequestBody } from '@auth/models/LoginRequestBody';
import {
  BadRequestException,
  CanActivate,
  ExecutionContext,
  Injectable,
} from '@nestjs/common';
import { validate } from 'class-validator';
import { Request } from 'express';

@Injectable()
export class LoginValidationGuard implements CanActivate {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();
    const body = request.body;
    const loginRequestBody = new LoginRequestBody();
    loginRequestBody.email = body['email'];
    loginRequestBody.password = body['password'];
    const validations = await validate(loginRequestBody);
    if (!validations.length) return true;

    throw new BadRequestException(
      validations.reduce((acc, curr) => {
        return [...acc, ...Object.values(curr.constraints)];
      }, []),
    );
  }
}
