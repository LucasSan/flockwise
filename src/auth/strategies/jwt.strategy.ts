import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'boidacarapreta',
    });
  }

  async validate(payload) {
    return {
      id: payload.id,
      email: payload.email,
      name: payload.name,
      organizationId: payload.organizationId,
      roleId: payload.roleId,
      departmentId: payload.departmentId,
      perfilId: payload.perfilId,
      permissions: payload.permissions,
    };
  }
}
