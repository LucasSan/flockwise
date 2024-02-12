import { EvaluationTypeEnum } from '@prisma/client';

export function mockFindOneEvaluation() {
  return {
    id: 1,
    // status: EvaluationStatusEnum.PENDING,
    user: {
      id: 1,
      name: 'Lucas Auto',
    },
    evaluationType: {
      id: 1,
      name: EvaluationTypeEnum.AUTO,
      weight: 25,
    },
    userEvaluator: {
      id: 1,
      name: 'Lucas Auto',
    },
    evaluationCycle: {
      id: 1,
      name: 'Evaluation Cycle 1',
    },
    evaluationItemCompetences: [
      {
        id: 1,
        evaluationId: 1,
        itemCompetenceId: 1,
        scoreRange: { name: 'name', id: 1, score: 1 },
        partialScore: 0,
        itemCompetence: {
          id: 1,
          name: 'Item Competence 1',
          description: 'Item Competence 1',
          autoWeight: 25,
          leaderWeight: 25,
          pairsWeight: 25,
          competence: {
            id: 1,
            name: 'Competence 1',
          },
        },
      },
    ],
  };
}
