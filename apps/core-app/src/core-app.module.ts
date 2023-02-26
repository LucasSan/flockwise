import { Module } from '@nestjs/common';
import { CoreAppController } from './core-app.controller';
import { CoreAppService } from './core-app.service';
import { OrganizationModule } from './organization/organization.module';
import { UsersModule } from './users/users.module';
import { DepartmentsModule } from './departments/departments.module';
import { RolesModule } from './roles/roles.module';
import { CompetencesModule } from './competences/competences.module';
import { ItemCompetencesModule } from './item-competences/item-competences.module';
import { EvaluationCyclesModule } from './evaluation-cycles/evaluation-cycles.module';
import { EvaluationsModule } from './evaluations/evaluations.module';
import { EvaluationTypesModule } from './evaluation-types/evaluation-types.module';
import { EvaluationItemCompetencesModule } from './evaluation-item-competences/evaluation-item-competences.module';
import { ScoreModule } from './score/score.module';
import { IdpsModule } from './idps/idps.module';
import { AuthModule } from './auth/auth.module';
import { JwtAuthGuard } from './auth/guards/jwt-auth.guard';
import { APP_GUARD } from '@nestjs/core';
import { ScoreRangesModule } from './score-ranges/score-ranges.module';
import { PermissionsModule } from './permissions/permissions.module';
import { PerfilPermissionsModule } from './perfil-permissions/perfil-permissions.module';
import { FeaturesModule } from './features/features.module';
import { PermissionFeaturesModule } from './permission-features/permission-features.module';
import { UserPerfilsModule } from './user-perfils/user-perfils.module';

@Module({
  imports: [
    AuthModule,
    OrganizationModule,
    UsersModule,
    DepartmentsModule,
    RolesModule,
    CompetencesModule,
    ItemCompetencesModule,
    EvaluationCyclesModule,
    EvaluationsModule,
    EvaluationTypesModule,
    EvaluationItemCompetencesModule,
    ScoreModule,
    IdpsModule,
    ScoreRangesModule,
    PermissionsModule,
    PerfilPermissionsModule,
    FeaturesModule,
    PermissionFeaturesModule,
    UserPerfilsModule,
  ],
  controllers: [CoreAppController],
  providers: [
    CoreAppService,
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
  ],
})
export class CoreAppModule {}
