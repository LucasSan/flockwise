export function mockFindAllUserIdps() {
  return [
    {
      id: 1,
      userId: 1,
      evaluationCycleId: 1,
      competenceId: 1,
      itemCompetenceId: 1,
      description: 'Description',
      startDate: new Date(),
      endDate: new Date(),
      progress: 1,
      statusId: 1,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];
}

export function mockFindOneUserIdp() {
  return {
    id: 1,
    userId: 1,
    evaluationCycleId: 1,
    competenceId: 1,
    itemCompetenceId: 1,
    description: 'Description',
    startDate: new Date(),
    endDate: new Date(),
    progress: 1,
    statusId: 1,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
}
