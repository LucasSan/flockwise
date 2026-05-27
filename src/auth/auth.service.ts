import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import { User } from '../modules/users/entities/user.entity';
import { UsersService } from '../modules/users/services/users.service';
import { PrismaService } from '../database/prisma.service';
import { buildPermissions } from './helpers/permissions.helper';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly userService: UsersService,
    private readonly prisma: PrismaService,
  ) {}

  async login(user: User) {
    const permissionsData = await this.userService.getPermissionsByUserId({
      id: user.id,
    });
    const permissions = buildPermissions(permissionsData);

    const perfilName = permissionsData?.UserPerfil?.name ?? null;

    const payload = {
      sub: user.id,
      id: user.id,
      email: user.email,
      name: user.name,
      organizationId: user.organizationId,
      role: user.roles?.name,
      departmentId: user.departmentId,
      perfilId: user.perfilId,
      perfilName,
      isFirstLogin: user.isFirstLogin,
      permissions,
    };

    const access_token = this.jwtService.sign(payload, { expiresIn: '15m' });
    const refresh_token = await this.createRefreshToken(user.id);

    return {
      access_token,
      refresh_token,
      userData: {
        id: user.id,
        email: user.email,
        name: user.name,
        organizationId: user.organizationId,
        departmentId: user.departmentId,
        perfilId: user.perfilId,
        perfilName,
        isFirstLogin: user.isFirstLogin,
        permissions,
      },
    };
  }

  async validateUser(email: string, password: string) {
    const user = await this.userService.findOneByEmail({
      email,
      isActive: true,
    });

    if (user) {
      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (isPasswordValid) {
        const { password: _, ...result } = user;
        return result;
      }
    }

    throw new UnauthorizedException(
      'Email address or password provided is incorrect.',
    );
  }

  async refreshTokens(refreshToken: string) {
    const hashedToken = crypto
      .createHash('sha256')
      .update(refreshToken)
      .digest('hex');

    const session = await this.prisma.session.findUnique({
      where: { sessionToken: hashedToken },
      include: { user: { include: { roles: true } } },
    });

    if (!session || session.expires < new Date()) {
      if (session) {
        await this.prisma.session.delete({ where: { id: session.id } });
      }
      throw new UnauthorizedException('Refresh token invalid or expired.');
    }

    await this.prisma.session.delete({ where: { id: session.id } });
    const newRefreshToken = await this.createRefreshToken(session.userId);

    const permissionsData = await this.userService.getPermissionsByUserId({
      id: session.userId,
    });
    const permissions = buildPermissions(permissionsData);

    const payload = {
      sub: session.userId,
      id: session.userId,
      email: session.user.email,
      name: session.user.name,
      organizationId: session.user.organizationId,
      role: session.user.roles?.name,
      departmentId: session.user.departmentId,
      perfilId: session.user.perfilId,
      perfilName: permissionsData?.UserPerfil?.name ?? null,
      isFirstLogin: session.user.isFirstLogin,
      permissions,
    };

    return {
      access_token: this.jwtService.sign(payload, { expiresIn: '15m' }),
      refresh_token: newRefreshToken,
    };
  }

  async revokeRefreshTokens(userId: number) {
    await this.prisma.session.deleteMany({ where: { userId } });
  }

  private async createRefreshToken(userId: number): Promise<string> {
    const token = crypto.randomBytes(40).toString('hex');
    const hashedToken = crypto
      .createHash('sha256')
      .update(token)
      .digest('hex');
    const expires = new Date();
    expires.setDate(expires.getDate() + 7);

    await this.prisma.session.create({
      data: { sessionToken: hashedToken, userId, expires },
    });

    return token;
  }

  me(user: User) {
    return { userData: user };
  }
}
