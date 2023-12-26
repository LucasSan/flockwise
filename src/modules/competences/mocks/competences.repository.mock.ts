export function mockFindMany() {
  return [
    {
      id: 1,
      name: 'Team Work',
      roles: {
        id: 1,
        name: 'Dev',
      },
      itemCompetences: [
        {
          id: 1,
          name: 'Item Competence',
          autoWeight: 1,
          leaderWeight: 2,
          pairsWeight: 3,
        },
      ],
      createdAt: new Date(),
      updatedAt: new Date(),
      roleId: 1,
    },
  ];
}

export function mockFindOne() {
  return {
    id: 1,
    name: 'Team Work',
    roles: {
      id: 1,
      name: 'Dev',
    },
    itemCompetences: [
      {
        id: 1,
        name: 'Item Competence',
        autoWeight: 1,
        leaderWeight: 2,
        pairsWeight: 3,
      },
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
    roleId: 1,
  };
}

export function mockCreate() {
  return {
    id: 1,
    name: 'Team Work',
    createdAt: new Date(),
    updatedAt: new Date(),
    roleId: 1,
  };
}
