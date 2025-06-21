import { Module } from '@nestjs/common';
import { ImportExcelController } from './controller/import-excel.controller';
import { ImportExcelService } from './services/import-excel.service';
import { CompetencesRepository } from '@modules/competences/repository/competences.repository';
import { ItemCompetencesRepository } from '@modules/item-competences/repository/item-competences.repository';
import { RolesRepository } from '@modules/roles/repository/roles.repository';
import { DepartmentsRepository } from '@modules/departments/repository/departments.repository';
import { RolesCompetenceRepository } from '@modules/roles-competence/repository/roles-competence.repository';

@Module({
  controllers: [ImportExcelController],
  providers: [
    ImportExcelService,
    CompetencesRepository,
    ItemCompetencesRepository,
    RolesRepository,
    DepartmentsRepository,
    RolesCompetenceRepository,
  ],
})
export class ImportExcelModule {}
