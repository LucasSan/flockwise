import {
  EvaluationTypeEnum,
  MessageTemplateEnum,
  MessageTypeEnum,
  PrismaClient,
} from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function deleteOldData() {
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
  await prisma.scoreRangeEvaluationCycle.deleteMany();
  await prisma.scoreRange.deleteMany();
  await prisma.evaluationCycle.deleteMany();
  await prisma.perfilPermissions.deleteMany();
  await prisma.permissionFeature.deleteMany();
  await prisma.permissions.deleteMany();
  await prisma.feature.deleteMany();
  await prisma.userPerfil.deleteMany();
  await prisma.messageTemplateOrganization.deleteMany();
  await prisma.messageTemplate.deleteMany();
  await prisma.messageType.deleteMany();
  await prisma.organization.deleteMany();
}

async function createDevelopmentPlanStatus() {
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
}

async function createOrganization() {
  return prisma.organization.create({
    data: {
      name: 'ACME Organizations',
    },
  });
}

async function createDepartments(organizationId: number) {
  await prisma.department.createMany({
    data: [
      {
        name: 'Human Resources',
        level: '1.0.0.0',
        organizationId,
      },
      {
        name: 'IT',
        level: '1.0.0.0',
        organizationId,
      },
    ],
  });
}

async function createEvaluationCycle(organizationId: number) {
  return prisma.evaluationCycle.create({
    data: {
      name: 'Ciclo de Avaliacao 1',
      description: 'Descricao do Ciclo de Avaliacao 1',
      cycleStartAt: '2024-02-05T10:00:00Z',
      cycleEndAt: '2024-12-31T23:59:59Z',
      organizationId,
    },
  });
}

async function createScoreRanges(organizationId: number) {
  await prisma.scoreRange.createMany({
    data: [
      {
        name: 'Main',
        scoreName: 'Excelent',
        score: 4,
        isActive: true,
        organizationId,
      },
      {
        name: 'Main',
        scoreName: 'Good',
        score: 3,
        isActive: true,
        organizationId,
      },
      {
        name: 'Main',
        scoreName: 'Regular',
        score: 2,
        isActive: true,
        organizationId,
      },
      {
        name: 'Main',
        scoreName: 'Bad',
        score: 1,
        isActive: true,
        organizationId,
      },
    ],
  });
}

async function createScoreRangeEvaluationCycle(
  scoreRangeId: number,
  evaluationCycleId: number,
) {
  return prisma.scoreRangeEvaluationCycle.create({
    data: {
      scoreRangeId,
      evaluationCycleId,
    },
  });
}

async function createEvaluationTypes(organizationId: number) {
  await prisma.evaluationType.createMany({
    data: [
      {
        name: EvaluationTypeEnum.AUTO,
        weight: 25,
        organizationId,
      },
      {
        name: EvaluationTypeEnum.LEADER,
        weight: 40,
        organizationId,
      },
      {
        name: EvaluationTypeEnum.PAIR,
        weight: 35,
        organizationId,
      },
      {
        name: EvaluationTypeEnum.FEEDBACK,
        weight: 40,
        organizationId,
      },
    ],
  });
}

async function createRoles(role: string, departmentId: number) {
  return prisma.roles.create({
    data: {
      name: role,
      departmentId: departmentId,
    },
  });
}

async function createUserPerfil(organizationId: number) {
  await prisma.userPerfil.createMany({
    data: [
      {
        name: 'User',
        organizationId,
      },
      {
        name: 'Admin',
        organizationId,
      },
      {
        name: 'God',
        organizationId,
      },
    ],
  });
}

async function createCompetenceTypes() {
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
}

async function createCompetences(competecenTypes) {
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
}

async function createItemCompetences(
  name: string,
  competenceId: number,
  autoWeight: number,
  leaderWeight: number,
  pairsWeight: number,
) {
  await prisma.itemCompetences.create({
    data: {
      name,
      competenceId,
      autoWeight,
      leaderWeight,
      pairsWeight,
    },
  });
}

async function createMessageType() {
  return prisma.messageType.createMany({
    data: [
      {
        name: MessageTypeEnum.EMAIL,
      },
      {
        name: MessageTypeEnum.SMS,
      },
      {
        name: MessageTypeEnum.PUSH,
      },
    ],
  });
}

async function createMessageTemplate() {
  const messageType = await prisma.messageType.findMany();
  return prisma.messageTemplate.create({
    data: {
      messageTypeId: messageType[0].id,
      name: MessageTemplateEnum.NEW_EVALUATION,
      message: 'Welcome to the system',
      subject: 'Welcome',
    },
  });
}

async function createMessageTemplateOrganization(organizationId: number) {
  const messageTemplate = await prisma.messageTemplate.findMany();
  return prisma.messageTemplateOrganization.create({
    data: {
      messageTemplateId: messageTemplate[0].id,
      organizationId,
      isActive: true,
    },
  });
}

async function main() {
  await deleteOldData();
  const organization = await createOrganization();
  await createDevelopmentPlanStatus();
  await createMessageType();
  await createMessageTemplate();
  await createMessageTemplateOrganization(organization.id);
  await createDepartments(organization.id);
  const departments = await prisma.department.findMany();
  const roleHRAnalyst = await createRoles('HR Analyst', departments[0].id);
  const roleBackendDeveloper = await createRoles(
    'Backend Developer',
    departments[1].id,
  );
  await createUserPerfil(organization.id);
  await createCompetenceTypes();
  const competecenceTypes = await prisma.competenceType.findMany();

  await createCompetences(competecenceTypes);
  const listCompetences = await prisma.competences.findMany();

  for (const competence of listCompetences) {
    const rolesCompetenceOne = await prisma.rolesCompetence.create({
      data: {
        competenceId: competence.id,
        roleId: roleHRAnalyst.id,
      },
    });
    const rolesCompetenceTwo = await prisma.rolesCompetence.create({
      data: {
        competenceId: competence.id,
        roleId: roleBackendDeveloper.id,
      },
    });

    if (competence.name === 'Somos Total') {
      await createItemCompetences(
        'Antecipa-se frente as atividades de seu trabalho',
        competence.id,
        7,
        5,
        8,
      );
      await createItemCompetences(
        'Age de acordo com os valores, normas e politicas da TOTAL',
        competence.id,
        7,
        5,
        5,
      );
      await createItemCompetences(
        'Demonstra orgulho e satisfacao por trabalhar na TOTAL',
        competence.id,
        0,
        6,
        0,
      );
    }
    if (competence.name === 'Foco do Cliente') {
      await createItemCompetences(
        'E receptivo frente as demandas do cliente, mesmo as nao planejadas',
        competence.id,
        6,
        4,
        12,
      );
      await createItemCompetences(
        'Cumpre os compromissos assumidos com o cliente',
        competence.id,
        8,
        4,
        0,
      );
      await createItemCompetences(
        'Escuta ativamente seus clientes para compreender suas necessidades',
        competence.id,
        10,
        0,
        8,
      );
    }
    if (competence.name === 'Accountability') {
      await createItemCompetences(
        'Alcanca as metas e objetivos estabelecidos pelo seu superior',
        competence.id,
        3,
        3,
        6,
      );
      await createItemCompetences(
        'Executa seu trabalho zelando por qualidade, prazos e gastos',
        competence.id,
        14,
        4,
        6,
      );
      await createItemCompetences(
        'Compreende sua responsabilidade e impacto no alcance dos resultados',
        competence.id,
        4,
        13,
        3,
      );
    }
    if (competence.name === 'Visao Sistemica e Estrategica') {
      await createItemCompetences(
        'Demonstra curiosidade em conhecer as atividades e processos que nao fazem parte do seu setor de atuacao',
        competence.id,
        0,
        4,
        2,
      );
      await createItemCompetences(
        'Reconhece como seu trabalho contribui para a realizacao de outras atividades e/ou setores',
        competence.id,
        5,
        0,
        5,
      );
      await createItemCompetences(
        'Conhece os objetivos da sua area e de que forma conectam-se com a estrategia da TOTAL',
        competence.id,
        7,
        6,
        4,
      );
    }
    if (competence.name === 'Planejamento e Execucao') {
      await createItemCompetences(
        'Registra adequadamente suas atividades, processo de trabalho e as informacoes geradas',
        competence.id,
        1,
        7,
        4,
      );
      await createItemCompetences(
        'Executa as atividades conforme as prioridades definidas pelo setor/departamento',
        competence.id,
        1,
        8,
        7,
      );
      await createItemCompetences(
        'Cumpre os procedimentos, padroes e praticas estabelecidas pela TOTAL',
        competence.id,
        2,
        9,
        7,
      );
    }
    if (competence.name === 'Lideranca') {
      await createItemCompetences(
        'Demonstra otimismo e engajamento estimulando pares e colegas para a obtencao de resultados',
        competence.id,
        2,
        2,
        0,
      );
      await createItemCompetences(
        'Apoia seus colegas no entendimento dos objetivos do setor/departamento',
        competence.id,
        3,
        2,
        2,
      );
      await createItemCompetences(
        'Trabalha sem a necessidade de supervisao direta na realizacao das suas atividades de rotina',
        competence.id,
        1,
        4,
        3,
      );
    }
    if (competence.name === 'Desenvolvimento de Pessoas') {
      await createItemCompetences(
        'Ouve atentamente os feedbacks que recebe e os incorpora a sua conduta',
        competence.id,
        3,
        2,
        4,
      );
      await createItemCompetences(
        'Busca informacoes no seu campo de atuacao ou ainda sobre o negocio',
        competence.id,
        3,
        1,
        4,
      );
      await createItemCompetences(
        'Mantem-se atualizado em relacao as informacoes e conhecimentos necessarios ao seu trabalho',
        competence.id,
        1,
        5,
        2,
      );
    }
    if (competence.name === 'Trabalho em Equipe') {
      await createItemCompetences(
        'Trabalha em parceria com os colegas do seu setor/departamento e com os demais da TOTAL',
        competence.id,
        1,
        1,
        3,
      );
      await createItemCompetences(
        'Expressa suas opinioes e respeita as diferentes opinioes de seus colegas',
        competence.id,
        4,
        2,
        1,
      );
      await createItemCompetences(
        'Coopera e ajuda aos outros na realizacao de seu trabalho',
        competence.id,
        7,
        3,
        4,
      );
    }

    const itemCompetencesList = await prisma.itemCompetences.findMany({
      where: { competenceId: competence.id },
    });

    for (const itemCompetence of itemCompetencesList) {
      await prisma.rolesItemCompetence.create({
        data: {
          rolesCompetenceId: rolesCompetenceOne.id,
          itemCompetenceId: itemCompetence.id,
        },
      });

      await prisma.rolesItemCompetence.create({
        data: {
          rolesCompetenceId: rolesCompetenceTwo.id,
          itemCompetenceId: itemCompetence.id,
        },
      });
    }
  }

  const evaluationCycle = await createEvaluationCycle(organization.id);
  await createScoreRanges(organization.id);
  const scoreRanges = await prisma.scoreRange.findMany({});

  for (const scoreRange of scoreRanges) {
    await createScoreRangeEvaluationCycle(scoreRange.id, evaluationCycle.id);
  }

  await createEvaluationTypes(organization.id);

  const listPerfil = await prisma.userPerfil.findMany({
    where: {
      organizationId: organization.id,
    },
  });
  await prisma.user.createMany({
    data: [
      {
        name: 'Lucas Germano',
        email: 'lucas@gmail.com',
        isFirstLogin: true,
        emailVerified: new Date(),
        password: await bcrypt.hash('12345678', 10),
        image: 'https://avatars.githubusercontent.com/u/25294569?v=4',
        organizationId: organization.id,
        departmentId: departments[1].id,
        roleId: roleBackendDeveloper.id,
        isActive: true,
        perfilId: listPerfil[0].id,
        startCompanyAt: new Date(),
      },
      {
        name: 'Pedro',
        email: 'pedro@gmail.com',
        isFirstLogin: true,
        emailVerified: new Date(),
        password: await bcrypt.hash('123456', 10),
        image: 'https://avatars.githubusercontent.com/u/25294569?v=4',
        organizationId: organization.id,
        departmentId: departments[0].id,
        roleId: roleHRAnalyst.id,
        isActive: true,
        perfilId: listPerfil[0].id,
        startCompanyAt: new Date(),
      },
      {
        name: 'Adriana',
        email: 'adriana@gmail.com',
        isFirstLogin: true,
        emailVerified: new Date(),
        password: await bcrypt.hash('123456', 10),
        image: 'https://avatars.githubusercontent.com/u/25294569?v=4',
        organizationId: organization.id,
        departmentId: departments[0].id,
        roleId: roleHRAnalyst.id,
        isActive: true,
        perfilId: listPerfil[0].id,
        startCompanyAt: new Date(),
      },
      {
        name: 'Manoel',
        email: 'manoel@gmail.com',
        isFirstLogin: true,
        emailVerified: new Date(),
        password: await bcrypt.hash('123456', 10),
        image: 'https://avatars.githubusercontent.com/u/25294569?v=4',
        organizationId: organization.id,
        departmentId: departments[1].id,
        roleId: roleBackendDeveloper.id,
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
  // const evaluationTypes = await prisma.evaluationType.findMany({
  //   where: {
  //     organizationId: organization.id,
  //   },
  // });

  await prisma.userLeader.createMany({
    data: [
      {
        leaderId: users[1].id,
        userId: users[0].id,
        evaluationCycleId: evaluationCycle.id,
      },
      {
        leaderId: users[1].id,
        userId: users[2].id,
        evaluationCycleId: evaluationCycle.id,
      },
      {
        leaderId: users[1].id,
        userId: users[3].id,
        evaluationCycleId: evaluationCycle.id,
      },
    ],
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

  // await prisma.evaluation.createMany({
  //   data: [
  //     {
  //       evaluationCycleId: evaluationCycle.id,
  //       userId: users[0].id,
  //       evaluatorId: users[0].id,
  //       evaluationTypeId: evaluationTypes[0].id,
  //       status: EvaluationStatusEnum.IN_PROGRESS,
  //     },
  //     {
  //       evaluationCycleId: evaluationCycle.id,
  //       userId: users[0].id,
  //       evaluatorId: users[1].id,
  //       evaluationTypeId: evaluationTypes[1].id,
  //       status: EvaluationStatusEnum.IN_PROGRESS,
  //     },
  //     {
  //       evaluationCycleId: evaluationCycle.id,
  //       userId: users[0].id,
  //       evaluatorId: users[2].id,
  //       evaluationTypeId: evaluationTypes[2].id,
  //       status: EvaluationStatusEnum.IN_PROGRESS,
  //     },
  //     {
  //       evaluationCycleId: evaluationCycle.id,
  //       userId: users[0].id,
  //       evaluatorId: users[3].id,
  //       evaluationTypeId: evaluationTypes[2].id,
  //       status: EvaluationStatusEnum.IN_PROGRESS,
  //     },
  //   ],
  // });

  // const evaluations = await prisma.evaluation.findMany();
  // const itemCompetences = await prisma.itemCompetences.findMany();
  // const scoreGood = await prisma.scoreRange.findFirst({
  //   where: {
  //     scoreName: 'Good',
  //   },
  // });
  // for (const evaluation of evaluations) {
  //   for (const itemCompetence of itemCompetences) {
  //     let weight = 0;
  //     if (evaluation.evaluationTypeId === evaluationTypes[0].id) {
  //       weight = itemCompetence.autoWeight;
  //     } else if (evaluation.evaluationTypeId === evaluationTypes[1].id) {
  //       weight = itemCompetence.leaderWeight;
  //     } else if (evaluation.evaluationTypeId === evaluationTypes[2].id) {
  //       weight = itemCompetence.pairsWeight;
  //     }

  //     await prisma.evaluationItemCompetences.create({
  //       data: {
  //         evaluationId: evaluation.id,
  //         itemCompetenceId: itemCompetence.id,
  //         scoreRangeId: scoreGood.id,
  //         partialScore: (3 * weight) / 100,
  //       },
  //     });
  //   }
  // }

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
        name: 'Development Plans',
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
