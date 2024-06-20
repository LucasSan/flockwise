import {
  MiddlewareConsumer,
  Module,
  NestModule,
  RequestMethod,
} from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { PrismaService } from '@database/prisma.service';
import { UsersModule } from '../modules/users/users.module';
import { UsersService } from '../modules/users/services/users.service';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { LoginValidationMiddleware } from './middlewares/login-validation.middleware';
import { JwtStrategy } from './strategies/jwt.strategy';
import { LocalStrategy } from './strategies/local.strategy';
import { UsersRepository } from '@modules/users/repository/users.repository';
import { MailerService } from '@modules/mailer/services/mailer.service';
import { MessageTemplateOrganizationRepository } from '@modules/message-template-organization/repository/message-template-organization.repository';
import { EvaluationCyclesRepository } from '@modules/evaluation-cycles/repository/evaluation-cycle.repository';

@Module({
  imports: [
    UsersModule,
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET,
      signOptions: {
        expiresIn: '10m',
      },
    }),
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    LocalStrategy,
    JwtStrategy,
    UsersService,
    UsersRepository,
    PrismaService,
    MailerService,
    MessageTemplateOrganizationRepository,
    EvaluationCyclesRepository,
  ],
})
export class AuthModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoginValidationMiddleware)
      .forRoutes({ path: 'login', method: RequestMethod.POST });
  }
}
