import { Decimal } from '@prisma/client/runtime/library';

export function mockCreateManyRepositoryItemCompetences() {
  return {
    id: 1,
    evaluationId: 1,
    itemCompetenceId: 1,
    scoreRangeId: 1,
    createdAt: new Date(),
    updatedAt: new Date(),
    partialScore: new Decimal(0),
  };
}

export function mockFindAllRepositoryItemCompetences() {
  return [
    {
      id: 1,
      evaluationId: 1,
      itemCompetenceId: 1,
      scoreRangeId: 1,
      createdAt: new Date(),
      updatedAt: new Date(),
      partialScore: new Decimal(0),
    },
  ];
}

export function mockFindOneRepositoryItemCompetences() {
  return {
    id: 1,
    evaluationId: 1,
    itemCompetenceId: 1,
    scoreRangeId: 1,
    createdAt: new Date(),
    updatedAt: new Date(),
    partialScore: new Decimal(0),
  };
}
