export function mockFindAllServiceCompetences() {
  return {
    data: [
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
      },
    ],
    total: 1,
  };
}

export function mockFindOneServiceCompetence() {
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
  };
}

export function mockCreateServiceCompetence() {
  return {
    id: 1,
    name: 'Team Work',
    createdAt: new Date(),
    updatedAt: new Date(),
    roleId: 1,
  };
}
