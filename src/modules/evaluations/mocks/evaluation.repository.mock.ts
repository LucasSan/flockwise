import { EvaluationTypeEnum } from '@prisma/client';

export function mockFindOneEvaluation() {
  return {
    id: 1,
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
  };
}
