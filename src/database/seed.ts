import {
  EvaluationStatusEnum,
  EvaluationTypeEnum,
  PrismaClient,
} from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();
async function main() {
  await prisma.iDPStatus.deleteMany();
  await prisma.userScore.deleteMany();
  await prisma.evaluationItemCompetences.deleteMany();
  await prisma.evaluation.deleteMany();
  await prisma.evaluationType.deleteMany();
  await prisma.rolesCompetence.deleteMany();
  await prisma.itemCompetences.deleteMany();
  await prisma.competenceType.deleteMany();
  await prisma.competences.deleteMany();
  await prisma.userPairs.deleteMany();
  await prisma.userLeader.deleteMany();
  await prisma.user.deleteMany();

  await prisma.roles.deleteMany();
  await prisma.department.deleteMany();
  await prisma.scoreRange.deleteMany();
  await prisma.evaluationCycle.deleteMany();

  await prisma.perfilPermissions.deleteMany();
  await prisma.permissionFeature.deleteMany();
  await prisma.permissions.deleteMany();
  await prisma.feature.deleteMany();

  await prisma.userPerfil.deleteMany();
  await prisma.organization.deleteMany();

  await prisma.iDPStatus.createMany({
    data: [
      {
        name: 'To Do',
      },
      {
        name: 'In Progress',
      },
      {
        name: 'Done',
      },
    ],
  });

  const organization = await prisma.organization.create({
    data: {
      name: 'Organization Demo',
    },
  });
  const department = await prisma.department.create({
    data: {
      name: 'Department Demo',
      level: '1.0.0.0',
      organizationId: organization.id,
    },
  });
  await prisma.userPerfil.createMany({
    data: [
      {
        name: 'User',
        organizationId: organization.id,
      },
      {
        name: 'Admin',
        organizationId: organization.id,
      },
      {
        name: 'God',
        organizationId: organization.id,
      },
    ],
  });
  const roles = await prisma.roles.create({
    data: {
      name: 'Admin',
      departmentId: department.id,
    },
  });

  await prisma.competenceType.createMany({
    data: [
      {
        name: 'Soft Skills',
      },
      {
        name: 'HardSkills',
      },
    ],
  });

  const competecenTypes = await prisma.competenceType.findMany();

  await prisma.competences.createMany({
    data: [
      {
        name: 'Somos Total',
        competenceTypeId: competecenTypes[0].id,
      },
      {
        name: 'Foco do Cliente',
        competenceTypeId: competecenTypes[0].id,
      },
      {
        name: 'Accountability',
        competenceTypeId: competecenTypes[0].id,
      },
      {
        name: 'Visao Sistemica e Estrategica',
        competenceTypeId: competecenTypes[0].id,
      },
      {
        name: 'Planejamento e Execucao',
        competenceTypeId: competecenTypes[0].id,
      },
      {
        name: 'Lideranca',
        competenceTypeId: competecenTypes[0].id,
      },
      {
        name: 'Desenvolvimento de Pessoas',
        competenceTypeId: competecenTypes[0].id,
      },
      {
        name: 'Trabalho em Equipe',
        competenceTypeId: competecenTypes[0].id,
      },
    ],
  });
  const listCompetences = await prisma.competences.findMany();
  for (const competence of listCompetences) {
    await prisma.rolesCompetence.create({
      data: {
        competenceId: competence.id,
        roleId: roles.id,
      },
    });
    if (competence.name === 'Somos Total') {
      await prisma.itemCompetences.createMany({
        data: [
          {
            name: 'Antecipa-se frente as atividades de seu trabalho',
            competenceId: competence.id,
            autoWeight: 7,
            leaderWeight: 5,
            pairsWeight: 8,
          },
          {
            name: 'Age de acordo com os valores, normas e politicas da TOTAL',
            competenceId: competence.id,
            autoWeight: 7,
            leaderWeight: 5,
            pairsWeight: 5,
          },
          {
            name: 'Demonstra orgulho e satisfacao por trabalhar na TOTAL',
            competenceId: competence.id,
            autoWeight: 0,
            leaderWeight: 6,
            pairsWeight: 0,
          },
        ],
      });
    }
    if (competence.name === 'Foco do Cliente') {
      await prisma.itemCompetences.createMany({
        data: [
          {
            name: 'E receptivo frente as demandas do cliente, mesmo as nao planejadas',
            competenceId: competence.id,
            autoWeight: 6,
            leaderWeight: 4,
            pairsWeight: 12,
          },
          {
            name: 'Cumpre os compromissos assumidos com o cliente',
            competenceId: competence.id,
            autoWeight: 8,
            leaderWeight: 4,
            pairsWeight: 0,
          },
          {
            name: 'Escuta ativamente seus clientes para compreender suas necessidades',
            competenceId: competence.id,
            autoWeight: 10,
            leaderWeight: 0,
            pairsWeight: 8,
          },
        ],
      });
    }
    if (competence.name === 'Accountability') {
      await prisma.itemCompetences.createMany({
        data: [
          {
            name: 'Alcanca as metas e objetivos estabelecidos pelo seu superior',
            competenceId: competence.id,
            autoWeight: 3,
            leaderWeight: 3,
            pairsWeight: 6,
          },
          {
            name: 'Executa seu trabalho zelando por qualidade, prazos e gastos',
            competenceId: competence.id,
            autoWeight: 14,
            leaderWeight: 4,
            pairsWeight: 6,
          },
          {
            name: 'Compreende sua responsabilidade e impacto no alcance dos resultados',
            competenceId: competence.id,
            autoWeight: 4,
            leaderWeight: 13,
            pairsWeight: 3,
          },
        ],
      });
    }
    if (competence.name === 'Visao Sistemica e Estrategica') {
      await prisma.itemCompetences.createMany({
        data: [
          {
            name: 'Demonstra curiosidade em conhecer as atividades e processos que nao fazem parte do seu setor de atuacao',
            competenceId: competence.id,
            autoWeight: 0,
            leaderWeight: 4,
            pairsWeight: 2,
          },
          {
            name: 'Reconhece como seu trabalho contribui para a realizacao de outras atividades e/ou setores',
            competenceId: competence.id,
            autoWeight: 5,
            leaderWeight: 0,
            pairsWeight: 5,
          },
          {
            name: 'Conhece os objetivos da sua area e de que forma conectam-se com a estrategia da TOTAL',
            competenceId: competence.id,
            autoWeight: 7,
            leaderWeight: 6,
            pairsWeight: 4,
          },
        ],
      });
    }
    if (competence.name === 'Planejamento e Execucao') {
      await prisma.itemCompetences.createMany({
        data: [
          {
            name: 'Registra adequadamente suas atividades, processo de trabalho e as informacoes geradas',
            competenceId: competence.id,
            autoWeight: 1,
            leaderWeight: 7,
            pairsWeight: 4,
          },
          {
            name: 'Executa as atividades conforme as prioridades definidas pelo setor/departamento',
            competenceId: competence.id,
            autoWeight: 1,
            leaderWeight: 8,
            pairsWeight: 7,
          },
          {
            name: 'Cumpre os procedimentos, padroes e praticas estabelecidas pela TOTAL',
            competenceId: competence.id,
            autoWeight: 2,
            leaderWeight: 9,
            pairsWeight: 7,
          },
        ],
      });
    }
    if (competence.name === 'Lideranca') {
      await prisma.itemCompetences.createMany({
        data: [
          {
            name: 'Demonstra otimismo e engajamento estimulando pares e colegas para a obtencao de resultados',
            competenceId: competence.id,
            autoWeight: 2,
            leaderWeight: 2,
            pairsWeight: 0,
          },
          {
            name: 'Apoia seus colegas no entendimento dos objetivos do setor/departamento',
            competenceId: competence.id,
            autoWeight: 3,
            leaderWeight: 2,
            pairsWeight: 2,
          },
          {
            name: 'Trabalha sem a necessidade de supervisao direta na realizacao das suas atividades de rotina',
            competenceId: competence.id,
            autoWeight: 1,
            leaderWeight: 4,
            pairsWeight: 3,
          },
        ],
      });
    }
    if (competence.name === 'Desenvolvimento de Pessoas') {
      await prisma.itemCompetences.createMany({
        data: [
          {
            name: 'Ouve atentamente os feedbacks que recebe e os incorpora a sua conduta',
            competenceId: competence.id,
            autoWeight: 3,
            leaderWeight: 2,
            pairsWeight: 4,
          },
          {
            name: 'Busca informacoes no seu campo de atuacao ou ainda sobre o negocio',
            competenceId: competence.id,
            autoWeight: 3,
            leaderWeight: 1,
            pairsWeight: 4,
          },
          {
            name: 'Mantem-se atualizado em relacao as informacoes e conhecimentos necessarios ao seu trabalho',
            competenceId: competence.id,
            autoWeight: 1,
            leaderWeight: 5,
            pairsWeight: 2,
          },
        ],
      });
    }
    if (competence.name === 'Trabalho em Equipe') {
      await prisma.itemCompetences.createMany({
        data: [
          {
            name: 'Trabalha em parceria com os colegas do seu setor/departamento e com os demais da TOTAL',
            competenceId: competence.id,
            autoWeight: 1,
            leaderWeight: 1,
            pairsWeight: 3,
          },
          {
            name: 'Expressa suas opinioes e respeita as diferentes opinioes de seus colegas',
            competenceId: competence.id,
            autoWeight: 4,
            leaderWeight: 2,
            pairsWeight: 1,
          },
          {
            name: 'Coopera e ajuda aos outros na realizacao de seu trabalho',
            competenceId: competence.id,
            autoWeight: 7,
            leaderWeight: 3,
            pairsWeight: 4,
          },
        ],
      });
    }
  }

  const evaluationCycle = await prisma.evaluationCycle.create({
    data: {
      name: 'Ciclo de Avaliacao 1',
      description: 'Descricao do Ciclo de Avaliacao 1',
      cycleStartAt: '2023-02-05T10:00:00Z',
      cycleEndAt: '2023-12-31T23:59:59Z',
      organizationId: organization.id,
    },
  });
  await prisma.scoreRange.createMany({
    data: [
      {
        name: 'Main',
        scoreName: 'Excelent',
        score: 4,
        isActive: true,
        organizationId: organization.id,
      },
      {
        name: 'Main',
        scoreName: 'Good',
        score: 3,
        isActive: true,
        organizationId: organization.id,
      },
      {
        name: 'Main',
        scoreName: 'Regular',
        score: 2,
        isActive: true,
        organizationId: organization.id,
      },
      {
        name: 'Main',
        scoreName: 'Bad',
        score: 1,
        isActive: true,
        organizationId: organization.id,
      },
    ],
  });

  await prisma.evaluationType.createMany({
    data: [
      {
        name: EvaluationTypeEnum.AUTO,
        weight: 25,
        organizationId: organization.id,
      },
      {
        name: EvaluationTypeEnum.LEADER,
        weight: 40,
        organizationId: organization.id,
      },
      {
        name: EvaluationTypeEnum.PAIR,
        weight: 35,
        organizationId: organization.id,
      },
      {
        name: EvaluationTypeEnum.FEEDBACK,
        weight: 40,
        organizationId: organization.id,
      },
    ],
  });

  const listPerfil = await prisma.userPerfil.findMany({
    where: {
      organizationId: organization.id,
    },
  });
  await prisma.user.createMany({
    data: [
      {
        name: 'Lucas Auto',
        email: 'lucas@gmail.com',
        emailVerified: new Date(),
        password: await bcrypt.hash('123456', 10),
        image: 'https://avatars.githubusercontent.com/u/25294569?v=4',
        organizationId: organization.id,
        departmentId: department.id,
        roleId: roles.id,
        isActive: true,
        perfilId: listPerfil[0].id,
        startCompanyAt: new Date(),
      },
      {
        name: 'Lucas Leader',
        email: 'lucas-leader@gmail.com',
        emailVerified: new Date(),
        password: await bcrypt.hash('123456', 10),
        image: 'https://avatars.githubusercontent.com/u/25294569?v=4',
        organizationId: organization.id,
        departmentId: department.id,
        roleId: roles.id,
        isActive: true,
        perfilId: listPerfil[0].id,
        startCompanyAt: new Date(),
      },
      {
        name: 'Lucas Pair 1',
        email: 'lucas-pair-1@gmail.com',
        emailVerified: new Date(),
        password: await bcrypt.hash('123456', 10),
        image: 'https://avatars.githubusercontent.com/u/25294569?v=4',
        organizationId: organization.id,
        departmentId: department.id,
        roleId: roles.id,
        isActive: true,
        perfilId: listPerfil[0].id,
        startCompanyAt: new Date(),
      },
      {
        name: 'Lucas Pair 2',
        email: 'lucas-pair-2@gmail.com',
        emailVerified: new Date(),
        password: await bcrypt.hash('123456', 10),
        image: 'https://avatars.githubusercontent.com/u/25294569?v=4',
        organizationId: organization.id,
        departmentId: department.id,
        roleId: roles.id,
        isActive: true,
        perfilId: listPerfil[0].id,
        startCompanyAt: new Date(),
      },
    ],
  });

  const users = await prisma.user.findMany({
    where: {
      organizationId: organization.id,
    },
  });
  const evaluationTypes = await prisma.evaluationType.findMany({
    where: {
      organizationId: organization.id,
    },
  });

  await prisma.userLeader.create({
    data: {
      leaderId: users[1].id,
      userId: users[0].id,
      evaluationCycleId: evaluationCycle.id,
    },
  });

  await prisma.userPairs.create({
    data: {
      pairId: users[2].id,
      userId: users[0].id,
      evaluationCycleId: evaluationCycle.id,
    },
  });

  await prisma.userPairs.create({
    data: {
      pairId: users[3].id,
      userId: users[0].id,
      evaluationCycleId: evaluationCycle.id,
    },
  });

  await prisma.evaluation.createMany({
    data: [
      {
        evaluationCycleId: evaluationCycle.id,
        userId: users[0].id,
        evaluatorId: users[0].id,
        evaluationTypeId: evaluationTypes[0].id,
        status: EvaluationStatusEnum.IN_PROGRESS,
      },
      {
        evaluationCycleId: evaluationCycle.id,
        userId: users[0].id,
        evaluatorId: users[1].id,
        evaluationTypeId: evaluationTypes[1].id,
        status: EvaluationStatusEnum.IN_PROGRESS,
      },
      {
        evaluationCycleId: evaluationCycle.id,
        userId: users[0].id,
        evaluatorId: users[2].id,
        evaluationTypeId: evaluationTypes[2].id,
        status: EvaluationStatusEnum.IN_PROGRESS,
      },
      {
        evaluationCycleId: evaluationCycle.id,
        userId: users[0].id,
        evaluatorId: users[3].id,
        evaluationTypeId: evaluationTypes[2].id,
        status: EvaluationStatusEnum.IN_PROGRESS,
      },
    ],
  });

  const evaluations = await prisma.evaluation.findMany();
  const itemCompetences = await prisma.itemCompetences.findMany();
  const scoreGood = await prisma.scoreRange.findFirst({
    where: {
      scoreName: 'Good',
    },
  });
  for (const evaluation of evaluations) {
    for (const itemCompetence of itemCompetences) {
      let weight = 0;
      if (evaluation.evaluationTypeId === evaluationTypes[0].id) {
        weight = itemCompetence.autoWeight;
      } else if (evaluation.evaluationTypeId === evaluationTypes[1].id) {
        weight = itemCompetence.leaderWeight;
      } else if (evaluation.evaluationTypeId === evaluationTypes[2].id) {
        weight = itemCompetence.pairsWeight;
      }

      await prisma.evaluationItemCompetences.create({
        data: {
          evaluationId: evaluation.id,
          itemCompetenceId: itemCompetence.id,
          scoreRangeId: scoreGood.id,
          partialScore: (3 * weight) / 100,
        },
      });
    }
  }

  await prisma.feature.createMany({
    data: [
      {
        name: 'Competences',
        organizationId: organization.id,
        isActive: true,
      },
      {
        name: 'Departments',
        organizationId: organization.id,
        isActive: true,
      },
      {
        name: 'Evaluations',
        organizationId: organization.id,
        isActive: true,
      },
      {
        name: 'Evaluation Types',
        organizationId: organization.id,
        isActive: true,
      },
      {
        name: 'Evaluation Cycles',
        organizationId: organization.id,
        isActive: true,
      },
      {
        name: 'Features',
        organizationId: organization.id,
        isActive: true,
      },
      {
        name: 'idps',
        organizationId: organization.id,
        isActive: true,
      },
      {
        name: 'organization',
        organizationId: organization.id,
        isActive: true,
      },
      {
        name: 'Perfil Permissions',
        organizationId: organization.id,
        isActive: true,
      },
      {
        name: 'Permission Features',
        organizationId: organization.id,
        isActive: true,
      },
      {
        name: 'Permissions',
        organizationId: organization.id,
        isActive: true,
      },
      {
        name: 'Roles',
        organizationId: organization.id,
        isActive: true,
      },
      {
        name: 'Score Ranges',
        organizationId: organization.id,
        isActive: true,
      },
      {
        name: 'User Perfils',
        organizationId: organization.id,
        isActive: true,
      },
      {
        name: 'Users',
        organizationId: organization.id,
        isActive: true,
      },
    ],
  });
  const features = await prisma.feature.findMany({
    where: {
      organizationId: organization.id,
    },
  });
  for (const feature of features) {
    await prisma.permissions.createMany({
      data: [
        {
          name: `${feature.name.toLowerCase().replace(' ', '-')}:create`,
          description: `Create ${feature.name}`,
        },
        {
          name: `${feature.name.toLowerCase().replace(' ', '-')}:list`,
          description: `List ${feature.name}`,
        },
        {
          name: `${feature.name.toLowerCase().replace(' ', '-')}:update`,
          description: `Update ${feature.name}`,
        },
        {
          name: `${feature.name.toLowerCase().replace(' ', '-')}:delete`,
          description: `Delete ${feature.name}`,
        },
      ],
    });
  }

  for (const feature of features) {
    const permissionCreate = await prisma.permissions.findFirst({
      where: {
        name: `${feature.name.toLowerCase().replace(' ', '-')}:create`,
      },
    });
    const permissionList = await prisma.permissions.findFirst({
      where: {
        name: `${feature.name.toLowerCase().replace(' ', '-')}:list`,
      },
    });
    const permissionUpdate = await prisma.permissions.findFirst({
      where: {
        name: `${feature.name.toLowerCase().replace(' ', '-')}:update`,
      },
    });
    const permissionDelete = await prisma.permissions.findFirst({
      where: {
        name: `${feature.name.toLowerCase().replace(' ', '-')}:delete`,
      },
    });
    await prisma.permissionFeature.createMany({
      data: [
        { featureId: feature.id, permissionId: permissionCreate.id },
        { featureId: feature.id, permissionId: permissionList.id },
        { featureId: feature.id, permissionId: permissionUpdate.id },
        { featureId: feature.id, permissionId: permissionDelete.id },
      ],
    });
  }

  const userPerfils = await prisma.userPerfil.findMany({
    where: {
      organizationId: organization.id,
    },
  });
  const permissions = await prisma.permissionFeature.findMany();
  for (const userPerfil of userPerfils) {
    for (const permission of permissions) {
      await prisma.perfilPermissions.create({
        data: {
          perfilId: userPerfil.id,
          permissionFeatureId: permission.id,
        },
      });
    }
  }
}
main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
