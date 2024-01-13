export function mockFindAllRepositoryEvaluationCycles() {
  return [
    {
      id: 1,
      name: 'Evaluation Cycle',
      description: 'Description',
      cycleStartAt: new Date(),
      cycleEndAt: new Date(),
      createdAt: new Date(),
      updatedAt: new Date(),
      organizationId: 1,
    },
  ];
}

export function mockFindOneRepositoryEvaluationCycle() {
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

export function mockCreateRepositoryEvaluationCycle() {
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
