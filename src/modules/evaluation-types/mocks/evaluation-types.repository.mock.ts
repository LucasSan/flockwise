import { EvaluationTypeEnum } from '@prisma/client';

export function mockFindOneEvaluationType() {
  return {
    id: 1,
    name: EvaluationTypeEnum.AUTO,
    weight: 1,
  };
}
