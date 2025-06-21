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
import { DevelopmentPlanModule } from './modules/development-plans/development-plan.module';
import { AuthModule } from './auth/auth.module';
import { APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { ScoreRangesModule } from './modules/score-ranges/score-ranges.module';
import { PermissionsModule } from './modules/permissions/permissions.module';
import { PerfilPermissionsModule } from './modules/perfil-permissions/perfil-permissions.module';
import { FeaturesModule } from './modules/features/features.module';
import { PermissionFeaturesModule } from './modules/permission-features/permission-features.module';
import { UserPerfilsModule } from './modules/user-perfils/user-perfils.module';
import { PrismaModule } from '@database/prisma.module';
import { ConfigModule } from '@nestjs/config';
import { MailerModule } from '@modules/mailer/mailer.module';
import { RolesCompetenceModule } from '@modules/roles-competence/roles-competence.module';
import { CompetenceTypesModule } from '@modules/competence-types/competence-types.module';
import { EvaluationManagementModule } from '@modules/evaluation-management/evaluation-management.module';
import * as AWS from 'aws-sdk';
import { JwtAuthGuard } from '@auth/guards/jwt-auth.guard';
import { join } from 'path';
import { UserLeaderModule } from '@modules/user-leader/user-leader.module';
import { UserPairModule } from '@modules/user-pair/user-pair.module';
import { MessageTemplateModule } from '@modules/message-template/message-template.module';
import { MessageTemplateOrganizationModule } from '@modules/message-template-organization/message-template-organization.module';
import { UserNotificationModule } from '@modules/user-notification/user-notification.module';
import { ImportExcelModule } from '@modules/import-excel/import-excel.module';
import { CacheInterceptor, CacheModule } from '@nestjs/cache-manager';
import { CommonModule } from '@common/common.module';

@Module({
  imports: [
    CacheModule.register({
      isGlobal: true,
    }),
    ConfigModule.forRoot({
      envFilePath: [
        join(__dirname, '..', `.env.${process.env.NODE_ENV}`),
        join(__dirname, '..', '.env'),
      ],
      isGlobal: true,
    }),
    CommonModule,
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
    DevelopmentPlanModule,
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
    UserLeaderModule,
    UserPairModule,
    MessageTemplateModule,
    MessageTemplateOrganizationModule,
    UserNotificationModule,
    ImportExcelModule,
  ],
  controllers: [CoreAppController],
  providers: [
    CoreAppService,
    {
      provide: APP_INTERCEPTOR,
      useClass: CacheInterceptor,
    },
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
