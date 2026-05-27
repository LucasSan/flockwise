import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly configService: ConfigService) {
    const secret = configService.get<string>('JWT_SECRET');
    if (!secret) {
      throw new Error('JWT_SECRET environment variable is not set');
    }
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: secret,
    });
  }

  validate(payload: any) {
    return {
      id: payload.id ?? payload.sub,
      email: payload.email,
      name: payload.name,
      organizationId: payload.organizationId,
      roleId: payload.roleId,
      departmentId: payload.departmentId,
      perfilId: payload.perfilId,
      perfilName: payload.perfilName ?? null,
      isFirstLogin: payload.isFirstLogin,
      permissions: payload.permissions ?? [],
    };
  }
}
