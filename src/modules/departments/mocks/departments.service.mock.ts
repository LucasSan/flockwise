export function mockFindAll() {
  return {
    data: [
      {
        id: 8,
        name: 'Department',
        level: '1.0.0.0',
      },
    ],
    total: 1,
  };
}

export function mockFindOne() {
  return {
    id: 8,
    name: 'Department',
    level: '1.0.0.0',
  };
}

export function mockCreate() {
  return {
    id: 1,
    name: 'Department 1',
    level: '1.0.0.0',
    createdAt: new Date(),
    updatedAt: new Date(),
    organizationId: 1,
    roleId: 1,
  };
}
