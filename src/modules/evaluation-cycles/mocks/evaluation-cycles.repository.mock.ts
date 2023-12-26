export function mockFindAll() {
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

export function mockFindOne() {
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

export function mockCreate() {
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
