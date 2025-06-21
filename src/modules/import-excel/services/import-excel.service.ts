import { Injectable } from '@nestjs/common';
import { CompetencesRepository } from '@modules/competences/repository/competences.repository';
import { ItemCompetencesRepository } from '@modules/item-competences/repository/item-competences.repository';
import { RolesRepository } from '@modules/roles/repository/roles.repository';
import { DepartmentsRepository } from '@modules/departments/repository/departments.repository';
import { RolesCompetenceRepository } from '@modules/roles-competence/repository/roles-competence.repository';
import { ImportExcelDto } from '../dto/import.dto';
import { Pagination } from '@common/helpers/pagination';
import readXlsxFile, { readSheetNames } from 'read-excel-file/node';

@Injectable()
export class ImportExcelService {
  constructor(
    private readonly competencesRepository: CompetencesRepository,
    private readonly itemCompetencesRepository: ItemCompetencesRepository,
    private readonly rolesRepository: RolesRepository,
    private readonly departmentsRepository: DepartmentsRepository,
    private readonly rolesCompetenceRepository: RolesCompetenceRepository,
  ) {}

  async importFeedbackFromExcel(body: ImportExcelDto) {
    const currentUser = {
      id: 1,
      email: 'lucas@gmail.com',
      name: 'Lucas Germano',
      organizationId: 2,
      roleId: undefined,
      departmentId: 4,
      perfilId: 4,
      permissions: [''],
      roles: {
        id: 1,
        name: '',
        departmentId: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      image: '',
      isFirstLogin: false,
      password: '1',
    };

    const sheets = await readSheetNames(body.filePath);
    for (const sheet of sheets) {
      const hasRoles = await this.rolesRepository.findAll({
        name: sheet,
        department: { organization: { name: body.organizationName } },
      });
      const departments = await this.departmentsRepository.findAll(
        {
          organization: { name: body.organizationName },
        },
        currentUser,
      );
      let rolesDatabase;
      if (!hasRoles.data.length) {
        rolesDatabase = await this.rolesRepository.create({
          name: sheet,
          departmentId: departments.data[0].id,
        });
      } else {
        rolesDatabase = hasRoles.data[0];
      }

      const sheetData = await readXlsxFile(body.filePath, { sheet });

      for (let i = 1; i < sheetData.length; i++) {
        const competence = `${sheetData[i][0]}`;
        const itemCompetence = `${sheetData[i][1]}`;
        const autoWeight = `${sheetData[i][2]}`;
        const leaderWeight = `${sheetData[i][3]}`;
        const pairsWeight = `${sheetData[i][4]}`;

        const hasCompetence = await this.competencesRepository.findAll(
          { name: competence },
          currentUser,
          {},
        );

        // 1. Competence
        let competenceDatabase;
        if (!hasCompetence.data.length) {
          competenceDatabase = await this.competencesRepository.create({
            name: competence,
          });
        } else {
          competenceDatabase = hasCompetence.data[0];
        }

        // 2. Item Competence
        const hasItemCompetence = await this.itemCompetencesRepository.findAll(
          { name: itemCompetence, competenceId: competenceDatabase.id },
          currentUser,
          {},
        );
        let itemCompetenceDatabase;
        if (!hasItemCompetence.data.length) {
          itemCompetenceDatabase = await this.itemCompetencesRepository.create({
            name: itemCompetence,
            competenceId: competenceDatabase.id,
            autoWeight: Number(autoWeight),
            leaderWeight: Number(leaderWeight),
            pairsWeight: Number(pairsWeight),
            finalWeight: 0,
          });
        } else {
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          itemCompetenceDatabase = hasItemCompetence.data[0];
        }

        // // 3. Roles Competence
        // const hasRolesCompetence = await this.rolesCompetenceRepository.findAll(
        //   {
        //     roleId: rolesDatabase.id,
        //     competenceId: competenceDatabase.id,
        //     rolesItemsCompetence: {
        //       some: {
        //         itemCompetenceId: itemCompetenceDatabase.id,
        //       },
        //     },
        //   },
        // );

        // if (!hasRolesCompetence.data.length) {
        //   await this.rolesCompetenceRepository.create({
        //     roleId: rolesDatabase.id,
        //     competenceId: competenceDatabase.id,
        //     itemCompetenceId: [itemCompetenceDatabase.id],
        //   });
        // }
      }

      const competencesList = await this.competencesRepository.findAll(
        {},
        currentUser,
        { pagination: new Pagination(0, 1000) },
      );
      const itemsCompetences = await this.itemCompetencesRepository.findAll(
        {},
        currentUser,
        { pagination: new Pagination(0, 1000) },
      );
      for (const competence of competencesList.data) {
        const itemCompetencesFilter = itemsCompetences.data
          .filter((c) => c.competence.id === competence.id)
          .map((i) => i.id);
        await this.rolesCompetenceRepository.create({
          roleId: rolesDatabase.id,
          competenceId: competence.id,
          itemCompetenceId: itemCompetencesFilter,
        });
      }
    }

    return 'ok';
  }
}
