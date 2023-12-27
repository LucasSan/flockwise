import { EvaluationTypeEnum } from '@prisma/client';

export function mockFindAllEvaluationTypes() {
  return [
    {
      id: 1,
      name: EvaluationTypeEnum.AUTO,
      weight: 1,
      organizationId: 1,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];
}

export function mockFindOneEvaluationType() {
  return {
    id: 1,
    name: EvaluationTypeEnum.AUTO,
    weight: 1,
    organizationId: 1,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
}
