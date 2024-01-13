export function mockFindAllServiceEvaluationCycles() {
  return {
    data: [
      {
        id: 1,
        name: 'Evaluation Cycle',
        description: 'Description',
        cycleStartAt: new Date(),
        cycleEndAt: new Date(),
      },
    ],
    total: 1,
  };
}

export function mockFindOneServiceEvaluationCycle() {
  return {
    id: 1,
    name: 'Evaluation Cycle',
    description: 'Description',
    cycleStartAt: new Date(),
    cycleEndAt: new Date(),
  };
}

export function mockCreateServiceEvaluationCycle() {
  return {
    id: 1,
    name: 'Evaluation Cycle',
    description: 'Description',
    cycleStartAt: new Date(),
    cycleEndAt: new Date(),
    createdAt: new Date(),
    updatedAt: new Date(),
    organizationId: 1,
  };
}
