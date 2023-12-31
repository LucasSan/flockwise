export function mockFindAllItemCompetences() {
  return [
    {
      id: 1,
      name: 'Item 1',
      competenceId: 1,
      autoWeight: 1,
      leaderWeight: 1,
      pairsWeight: 1,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];
}

export function mockFindOneItemCompetence() {
  return {
    id: 1,
    name: 'Item 1',
    competenceId: 1,
    autoWeight: 1,
    leaderWeight: 1,
    pairsWeight: 1,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
}
