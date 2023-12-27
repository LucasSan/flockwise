import { Decimal } from '@prisma/client/runtime/library';

export function mockCreateMany() {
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

export function mockFindAll() {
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

export function mockFindOne() {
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
