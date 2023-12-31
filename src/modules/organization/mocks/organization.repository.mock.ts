export function mockFindAllOrganizations() {
  return [
    {
      id: 1,
      name: 'Organization 1',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];
}

export function mockFindOneOrganization() {
  return {
    id: 1,
    name: 'Organization 1',
    createdAt: new Date(),
    updatedAt: new Date(),
  };
}
