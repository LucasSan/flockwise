import { Module } from '@nestjs/common';
import { CoreAppController } from './core-app.controller';
import { CoreAppService } from './core-app.service';
import { ThrottlerModule } from '@nestjs/throttler';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { ScheduleModule } from '@nestjs/schedule';
import { HealthModule } from './modules/health/health.module';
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
import { APP_GUARD } from '@nestjs/core';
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
import { JwtAuthGuard } from '@auth/guards/jwt-auth.guard';
import { FirstLoginGuard } from '@auth/guards/first-login.guard';
import { PermissionGuard } from '@auth/guards/permission.guard';
import { join } from 'path';
import { UserLeaderModule } from '@modules/user-leader/user-leader.module';
import { UserPairModule } from '@modules/user-pair/user-pair.module';
import { MessageTemplateModule } from '@modules/message-template/message-template.module';
import { MessageTemplateOrganizationModule } from '@modules/message-template-organization/message-template-organization.module';
import { UserNotificationModule } from '@modules/user-notification/user-notification.module';
import { ImportExcelModule } from '@modules/import-excel/import-excel.module';
import { TalentMatrixModule } from '@modules/talent-matrix/talent-matrix.module';
import { CacheModule } from '@nestjs/cache-manager';
import { CommonModule } from '@common/common.module';
import { BootstrapModule } from './bootstrap/bootstrap.module';
import { CandidatesModule } from '@modules/candidates/candidates.module';
import { HiringStagesModule } from '@modules/hiring-stages/hiring-stages.module';
import { ApplicationsModule } from '@modules/applications/applications.module';
import { InterviewFeedbackModule } from '@modules/interview-feedback/interview-feedback.module';
import { RewardProductsModule } from '@modules/reward-products/reward-products.module';
import { RewardRedemptionsModule } from '@modules/reward-redemptions/reward-redemptions.module';
import { UserPointsModule } from '@modules/user-points/user-points.module';
import { ConfigurationModule } from '@modules/configuration/configuration.module';
import { ReferralsModule } from '@modules/referrals/referrals.module';
import { FeatureFlagGuard } from '@auth/guards/feature-flag.guard';

@Module({
  imports: [
    ThrottlerModule.forRoot([
      {
        ttl: 60000,
        limit: 100,
      },
    ]),
    EventEmitterModule.forRoot(),
    ScheduleModule.forRoot(),
    CacheModule.register({
      isGlobal: true,
      ...(process.env.REDIS_URL ? { store: process.env.REDIS_URL } : {}),
    }),
    ConfigModule.forRoot({
      envFilePath: [
        join(__dirname, '..', `.env.${process.env.NODE_ENV}`),
        join(__dirname, '..', '.env'),
      ],
      isGlobal: true,
    }),
    BootstrapModule,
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
    TalentMatrixModule,
    CandidatesModule,
    HiringStagesModule,
    ApplicationsModule,
    InterviewFeedbackModule,
    RewardProductsModule,
    RewardRedemptionsModule,
    UserPointsModule,
    ConfigurationModule,
    ReferralsModule,
    HealthModule,
  ],
  controllers: [CoreAppController],
  providers: [
    CoreAppService,
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: FirstLoginGuard,
    },
    {
      provide: APP_GUARD,
      useClass: PermissionGuard,
    },
    {
      provide: APP_GUARD,
      useClass: FeatureFlagGuard,
    },
  ],
})
export class CoreAppModule {}
