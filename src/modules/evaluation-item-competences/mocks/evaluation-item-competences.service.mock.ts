import { Decimal } from '@prisma/client/runtime/library';

export function mockCreateManyServiceItemCompetences() {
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

export function mockFindAllServiceItemCompetences() {
  return [
    {
      id: 1,
      evaluationId: 1,
      itemCompetenceId: 1,
      scoreRange: { name: 'name', id: 1, score: 1 },
      partialScore: new Decimal(0),
    },
  ];
}

export function mockFindOneServiceItemCompetences() {
  return {
    id: 1,
    evaluationId: 1,
    itemCompetenceId: 1,
    scoreRange: { name: 'name', id: 1, score: 1 },
    partialScore: new Decimal(0),
  };
}
