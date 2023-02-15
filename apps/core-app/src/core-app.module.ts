import { Module } from '@nestjs/common';
import { CoreAppController } from './core-app.controller';
import { CoreAppService } from './core-app.service';
import { OrganizationModule } from './organization/organization.module';
import { UsersModule } from './users/users.module';
import { DepartmentsModule } from './departments/departments.module';
import { RolesModule } from './roles/roles.module';
import { CompetencesModule } from './competences/competences.module';
import { ItemCompetencesModule } from './item-competences/item-competences.module';
import { ScoresModule } from './scores/scores.module';
import { EvaluationCyclesModule } from './evaluation-cycles/evaluation-cycles.module';
import { EvaluationsModule } from './evaluations/evaluations.module';
import { EvaluationTypesModule } from './evaluation-types/evaluation-types.module';
import { EvaluationItemCompetencesModule } from './evaluation-item-competences/evaluation-item-competences.module';
import { ScoreModule } from './score/score.module';

@Module({
  imports: [
    OrganizationModule,
    UsersModule,
    DepartmentsModule,
    RolesModule,
    CompetencesModule,
    ItemCompetencesModule,
    ScoresModule,
    EvaluationCyclesModule,
    EvaluationsModule,
    EvaluationTypesModule,
    EvaluationItemCompetencesModule,
    ScoreModule,
  ],
  controllers: [CoreAppController],
  providers: [CoreAppService],
})
export class CoreAppModule {}
