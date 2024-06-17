import { Module } from '@nestjs/common';
import { ImportController } from './controller/competences.controller';
import { CompetencesRepository } from '@modules/competences/repository/competences.repository';
import { ItemCompetencesRepository } from '@modules/item-competences/repository/item-competences.repository';
import { RolesRepository } from '@modules/roles/repository/roles.repository';
import { DepartmentsRepository } from '@modules/departments/repository/departments.repository';
import { RolesCompetenceRepository } from '@modules/roles-competence/repository/roles-competence.repository';

@Module({
  controllers: [ImportController],
  providers: [
    CompetencesRepository,
    ItemCompetencesRepository,
    RolesRepository,
    DepartmentsRepository,
    RolesCompetenceRepository,
  ],
})
export class ImportModule {}
