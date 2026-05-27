import {
  EvaluationStatusEnum,
  EvaluationTypeEnum,
  MessageTemplateEnum,
  MessageTypeEnum,
  PrismaClient,
} from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

const namesToAddEnglish = [
  'Lucas',
  'Mary',
  'John',
  'Patricia',
  'Robert',
  'Jennifer',
  'Michael',
  'Linda',
  'William',
  'Elizabeth',
  'David',
  'Barbara',
  'Richard',
  'Susan',
  'Joseph',
  'Jessica',
  'Thomas',
  'Sarah',
  'Charles',
  'Karen',
  'Christopher',
  'Nancy',
  'Daniel',
  'Lisa',
  'Matthew',
  'Betty',
  'Anthony',
  'Margaret',
  'Donald',
  'Sandra',
  'Mark',
  'Ashley',
  'Paul',
  'Dorothy',
  'Steven',
  'Kimberly',
  'Andrew',
  'Emily',
  'Kenneth',
  'Donna',
  'Joshua',
  'Michelle',
  'George',
  'Carol',
  'Kevin',
  'Amanda',
  'Brian',
  'Melissa',
  'Edward',
  'Deborah',
  'Ronald',
  'Stephanie',
  'Timothy',
  'Rebecca',
  'Jason',
  'Laura',
  'Jeffrey',
  'Sharon',
  'Ryan',
  'Cynthia',
  'Jacob',
  'Kathleen',
  'Gary',
  'Amy',
  'Nicholas',
  'Shirley',
  'Eric',
  'Angela',
  'Jonathan',
  'Helen',
  'Stephen',
  'Anna',
  'Larry',
  'Brenda',
  'Justin',
  'Pamela',
  'Scott',
  'Nicole',
  'Brandon',
  'Emma',
  'Frank',
  'Samantha',
  'Benjamin',
  'Katherine',
  'Gregory',
  'Christine',
  'Raymond',
  'Debra',
  'Samuel',
  'Rachel',
  'Patrick',
  'Catherine',
  'Alexander',
  'Carolyn',
  'Jack',
  'Janet',
  'Dennis',
  'Ruth',
  'Jerry',
  'Maria',
];

const namesToAddPortuguese = [
  'Ana',
  'Bruno',
  'Carla',
  'Daniel',
  'Eduarda',
  'Fernando',
  'Gabriela',
  'Henrique',
  'Isabela',
  'João',
  'Larissa',
  'Marcelo',
  'Natália',
  'Otávio',
  'Paula',
  'Ricardo',
  'Sara',
  'Tiago',
  'Ursula',
  'Vanessa',
  'Wagner',
  'Ximena',
  'Yasmin',
  'Zeca',
  'Beatriz',
  'Carlos',
  'Diana',
  'Elias',
  'Fabiana',
  'Gustavo',
  'Helena',
  'Igor',
  'Juliana',
  'Kleber',
  'Lúcia',
  'Maurício',
  'Nicole',
  'Orlando',
  'Patrícia',
  'Rafael',
  'Sofia',
  'Tadeu',
  'Valéria',
  'Wilson',
  'Xavier',
  'Yuri',
  'Zuleica',
  'Artur',
  'Bianca',
  'César',
  'Débora',
  'Eduardo',
  'Felipe',
  'Glória',
  'Hugo',
  'Inês',
  'Jorge',
  'Karina',
  'Luiz',
  'Marta',
  'Nicolas',
  'Olga',
  'Pedro',
  'Renata',
  'Sérgio',
  'Tatiana',
  'Vicente',
  'Wesley',
  'Zilda',
  'Antônio',
  'Bárbara',
  'Cristiano',
  'Denise',
  'Ernesto',
  'Flávia',
  'Giovanni',
  'Horácio',
  'Iara',
  'Jonas',
  'Kátia',
  'Leandro',
  'Marina',
  'Nélson',
  'Oscar',
  'Paulo',
  'Raquel',
  'Simone',
  'Telma',
  'Verônica',
  'William',
  'Zenaide',
  'Alice',
  'Bruna',
  'Caio',
  'Davi',
  'Eliane',
  'Fernando',
  'Graziella',
  'Heloísa',
  'Ivan',
  'Júlio',
];

async function deleteOldData() {
  await prisma.cultureFitScore.deleteMany();
  await prisma.socialSignal.deleteMany();
  await prisma.socialAnalysisReport.deleteMany();
  await prisma.socialProfile.deleteMany();
  await prisma.application.deleteMany();
  await prisma.candidate.deleteMany();
  await prisma.hiringStage.deleteMany();
  await prisma.talentMatrixPosition.deleteMany();
  await prisma.userIDP.deleteMany();
  await prisma.userScore.deleteMany();
  await prisma.evaluationItemCompetences.deleteMany();
  await prisma.evaluation.deleteMany();
  await prisma.evaluationType.deleteMany();
  await prisma.rolesItemCompetence.deleteMany();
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

async function createOrganization() {
  return prisma.organization.createMany({
    data: [
      {
        name: 'ACME Organizations',
      },
      {
        name: 'Portuguese Organizations',
      },
    ],
  });
}

async function createDefaultHiringStages(organizationId: number) {
  await prisma.hiringStage.createMany({
    data: [
      { organizationId, name: 'Applied', order: 0, color: '#6366f1', isActive: true },
      { organizationId, name: 'Screening', order: 1, color: '#f59e0b', isActive: true },
      { organizationId, name: 'Interview', order: 2, color: '#3b82f6', isActive: true },
      { organizationId, name: 'Technical', order: 3, color: '#8b5cf6', isActive: true },
      { organizationId, name: 'Offer', order: 4, color: '#10b981', isActive: true },
      { organizationId, name: 'Hired', order: 5, color: '#22c55e', isActive: true },
      { organizationId, name: 'Rejected', order: 6, color: '#ef4444', isActive: true },
    ],
  });
}

async function organizationConfig(organizationId: number) {
  return prisma.organizationConfig.create({
    data: {
      organizationId,
      idpLeaderApproval: false,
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
        weight: 75,
        organizationId,
      },
      {
        name: EvaluationTypeEnum.PAIR,
        weight: 0,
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
      departmentId,
    },
  });
}

async function createRolesCompetence(roleId: number, competenceId: number) {
  return prisma.rolesCompetence.create({
    data: {
      roleId,
      competenceId,
    },
  });
}

async function createRolesItemCompetence(
  rolesCompetenceId: number,
  itemCompetenceId: number,
) {
  return prisma.rolesItemCompetence.create({
    data: {
      rolesCompetenceId,
      itemCompetenceId,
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

async function createCompetenceTypes(organizationId: number) {
  await prisma.competenceType.createMany({
    data: [
      {
        name: 'Soft Skills',
        organizationId,
      },
      {
        name: 'HardSkills',
        organizationId,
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
  const finalWeight =
    (autoWeight + leaderWeight + (!!pairsWeight ? pairsWeight : 0)) /
    (200 + (!!pairsWeight ? 100 : 0));
  await prisma.itemCompetences.create({
    data: {
      name,
      competenceId,
      autoWeight,
      leaderWeight,
      pairsWeight,
      finalWeight,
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

async function setUpOrganization(organization, namesToAdd) {
  await createMessageTemplateOrganization(organization.id);
  await createDepartments(organization.id);

  const departments = await prisma.department.findMany({
    where: { organizationId: organization.id },
  });
  const roleHRAnalyst = await createRoles('HR Analyst', departments[0].id);
  const roleBackendDeveloper = await createRoles(
    'Backend Developer',
    departments[1].id,
  );
  await createUserPerfil(organization.id);
  await createCompetenceTypes(organization.id);
  const competecenceTypes = await prisma.competenceType.findMany();

  await createCompetences(competecenceTypes);
  const listCompetences = await prisma.competences.findMany({
    where: {
      rolesCompetence: {
        none: {
          roles: {
            department: {
              NOT: {
                organizationId: organization.id,
              },
            },
          },
        },
      },
    },
  });

  for (const competence of listCompetences) {
    const rolesCompetenceOne = await createRolesCompetence(
      roleHRAnalyst.id,
      competence.id,
    );
    const rolesCompetenceTwo = await createRolesCompetence(
      roleBackendDeveloper.id,
      competence.id,
    );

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
      where: {
        competenceId: competence.id,
      },
    });

    for (const itemCompetence of itemCompetencesList) {
      await createRolesItemCompetence(rolesCompetenceOne.id, itemCompetence.id);
      await createRolesItemCompetence(rolesCompetenceTwo.id, itemCompetence.id);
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

  // Create Users.
  for (let i = 0; i < namesToAdd.length; i++) {
    const name = namesToAdd[i];
    await prisma.user.create({
      data: {
        name,
        email: `${name.toLowerCase()}+${i}@gmail.com`,
        isFirstLogin: true,
        emailVerified: new Date(),
        password: await bcrypt.hash('12345678', 10),
        image: 'https://avatars.githubusercontent.com/u/25294569?v=4',
        organizationId: organization.id,
        departmentId: departments[1].id,
        roleId: roleBackendDeveloper.id,
        isActive: true,
        perfilId: listPerfil[1].id,
        startCompanyAt: new Date(),
      },
    });
  }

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

  // Create Evaluations
  for (let i = 1; i < users.length; i++) {
    const user = users[i];
    await prisma.userLeader.create({
      data: {
        leaderId: users[0].id,
        userId: user.id,
        evaluationCycleId: null,
      },
    });
    await prisma.userLeader.create({
      data: {
        leaderId: users[0].id,
        userId: user.id,
        evaluationCycleId: evaluationCycle.id,
      },
    });

    await prisma.evaluation.create({
      data: {
        evaluationCycleId: evaluationCycle.id,
        userId: user.id,
        evaluatorId: user.id,
        evaluationTypeId: evaluationTypes[0].id,
        status: EvaluationStatusEnum.IN_PROGRESS,
      },
    });

    await prisma.evaluation.create({
      data: {
        evaluationCycleId: evaluationCycle.id,
        userId: user.id,
        evaluatorId: users[0].id,
        evaluationTypeId: evaluationTypes[1].id,
        status: EvaluationStatusEnum.IN_PROGRESS,
      },
    });
  }

  const evaluations = await prisma.evaluation.findMany({
    where: {
      user: {
        organizationId: organization.id,
      },
    },
  });
  const itemCompetences = await prisma.itemCompetences.findMany({
    where: {
      competence: {
        rolesCompetence: {
          some: {
            roles: {
              department: {
                organizationId: organization.id,
              },
            },
          },
        },
      },
    },
  });
  const scores = await prisma.scoreRange.findMany();

  // Create EvaluationItemCompetences
  for (const evaluation of evaluations) {
    for (const itemCompetence of itemCompetences) {
      let weight = 0;
      if (evaluation.evaluationTypeId === evaluationTypes[0].id) {
        weight = itemCompetence.autoWeight;
      } else if (evaluation.evaluationTypeId === evaluationTypes[1].id) {
        weight = itemCompetence.leaderWeight;
      }

      const score = scores[Math.floor(Math.random() * 4)];
      await prisma.evaluationItemCompetences.create({
        data: {
          evaluationId: evaluation.id,
          itemCompetenceId: itemCompetence.id,
          scoreRangeId: score.id,
          partialScore: (score.score * weight) / 100, // (item score * item weigth) * weight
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
        name: 'Development Plans',
        organizationId: organization.id,
        isActive: true,
      },
      {
        name: 'Organization',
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
      {
        name: 'Talent Matrix',
        organizationId: organization.id,
        isActive: true,
      },
      {
        name: 'Candidates',
        organizationId: organization.id,
        isActive: true,
      },
      {
        name: 'Applications',
        organizationId: organization.id,
        isActive: true,
      },
      {
        name: 'Hiring Stages',
        organizationId: organization.id,
        isActive: true,
      },
      {
        name: 'Social Analysis',
        organizationId: organization.id,
        isActive: true,
      },
      {
        name: 'Reward Marketplace',
        organizationId: organization.id,
        isActive: true,
      },
      {
        name: 'Reward Products',
        organizationId: organization.id,
        isActive: true,
      },
      {
        name: 'Reward Redemptions',
        organizationId: organization.id,
        isActive: true,
      },
      {
        name: 'User Points',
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
  const permissionsExist = await prisma.permissions.findMany();
  if (!permissionsExist.length) {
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
    where: { organizationId: organization.id },
  });

  const allPermissions = await prisma.permissionFeature.findMany({
    include: { permission: true },
  });

  // Permissions restricted to Admin (destructive system ops)
  const adminBlockedPermissions = [
    'user-perfils:delete',
    'permissions:delete',
    'perfil-permissions:delete',
  ];

  // Permissions available to the User profile (read-only on their domain)
  const userAllowedPermissions = [
    'evaluations:list',
    'development-plans:list',
    'talent-matrix:list',
    'reward-marketplace:list',
    'reward-products:list',
    'reward-redemptions:list',
    'reward-redemptions:create',
    'user-points:list',
  ];

  for (const userPerfil of userPerfils) {
    const perfilNameLower = userPerfil.name.toLowerCase();

    for (const permission of allPermissions) {
      const permName = permission.permission.name;

      if (perfilNameLower === 'god') {
        // God gets all permissions
        await prisma.perfilPermissions.create({
          data: { perfilId: userPerfil.id, permissionFeatureId: permission.id },
        });
      } else if (perfilNameLower === 'admin') {
        // Admin gets all except destructive system ops
        if (!adminBlockedPermissions.includes(permName)) {
          await prisma.perfilPermissions.create({
            data: { perfilId: userPerfil.id, permissionFeatureId: permission.id },
          });
        }
      } else {
        // User gets read-only access to their domain
        if (userAllowedPermissions.includes(permName)) {
          await prisma.perfilPermissions.create({
            data: { perfilId: userPerfil.id, permissionFeatureId: permission.id },
          });
        }
      }
    }
  }
}

async function main() {
  await deleteOldData();
  await createOrganization();
  const organizations = await prisma.organization.findMany();
  await createMessageType();
  await createMessageTemplate();

  for (let i = 0; i < organizations.length; i++) {
    const organization = organizations[i];
    await organizationConfig(organization.id);
    await createDefaultHiringStages(organization.id);
    const namesToAdd = i === 0 ? namesToAddEnglish : namesToAddPortuguese;
    await setUpOrganization(organization, namesToAdd);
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
