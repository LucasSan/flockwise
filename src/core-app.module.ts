import { Module } from '@nestjs/common';
import { CoreAppController } from './core-app.controller';
import { CoreAppService } from './core-app.service';
import { OrganizationModule } from './modules/organization/organization.module';
import { UsersModule } from './modules/users/users.module';
import { DepartmentsModule } from './modules/departments/departments.module';
import { RolesModule } from './modules/roles/roles.module';
import { CompetencesModule } from './modules/competences/competences.module';
import { ItemCompetencesModule } from './modules/item-competences/item-competences.module';
import { EvaluationCyclesModule } from './modules/evaluation-cycles/evaluation-cycles.module';
import { EvaluationsModule } from './modules/evaluations/evaluations.module';
import { EvaluationTypesModule } from './modules/evaluation-types/evaluation-types.module';
import { EvaluationItemCompetencesModule } from './modules/evaluation-item-competences/evaluation-item-competences.module';
import { ScoreModule } from './modules/score/score.module';
import { IdpsModule } from './modules/idps/idps.module';
import { AuthModule } from './auth/auth.module';
// import { JwtAuthGuard } from './auth/guards/jwt-auth.guard';
import { APP_GUARD } from '@nestjs/core';
import { ScoreRangesModule } from './modules/score-ranges/score-ranges.module';
import { PermissionsModule } from './modules/permissions/permissions.module';
import { PerfilPermissionsModule } from './modules/perfil-permissions/perfil-permissions.module';
import { FeaturesModule } from './modules/features/features.module';
import { PermissionFeaturesModule } from './modules/permission-features/permission-features.module';
import { UserPerfilsModule } from './modules/user-perfils/user-perfils.module';
import { PrismaModule } from '@database/prisma.module';
import { ConfigModule } from '@nestjs/config';
import configuration from './config/configuration';
import { MailerModule } from '@modules/mailer/mailer.module';
import { RolesCompetenceModule } from '@modules/roles-competence/roles-competence.module';
import { CompetenceTypesModule } from '@modules/competence-types/competence-types.module';
import { EvaluationManagementModule } from '@modules/evaluation-management/evaluation-management.module';
// import { AuthzModule } from './authz/authz.module';
import * as AWS from 'aws-sdk';
import { JwtAuthGuard } from '@auth/guards/jwt-auth.guard';
import { join } from 'path';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: [
        join(__dirname, '..', `.env.${process.env.NODE_ENV}`),
        join(__dirname, '..', '.env'),
      ],
      isGlobal: true,
      load: [configuration],
    }),
    PrismaModule,
    AuthModule,
    OrganizationModule,
    UsersModule,
    MailerModule,
    DepartmentsModule,
    RolesModule,
    CompetencesModule,
    ItemCompetencesModule,
    EvaluationCyclesModule,
    EvaluationTypesModule,
    ScoreModule,
    IdpsModule,
    ScoreRangesModule,
    PermissionsModule,
    PerfilPermissionsModule,
    FeaturesModule,
    PermissionFeaturesModule,
    UserPerfilsModule,
    EvaluationItemCompetencesModule,
    EvaluationsModule,
    RolesCompetenceModule,
    CompetenceTypesModule,
    EvaluationManagementModule,
    // AuthzModule,
  ],
  controllers: [CoreAppController],
  providers: [
    CoreAppService,
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    {
      provide: 'AWS',
      useValue: new AWS.S3({
        region: process.env.AWS_REGION,
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
      }),
    },
  ],
})
export class CoreAppModule {}
