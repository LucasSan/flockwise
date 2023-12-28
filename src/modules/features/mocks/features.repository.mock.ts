export function mockFindAllFeatures() {
  return [
    {
      id: 1,
      name: 'Feature 1',
      organizationId: 1,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];
}

export function mockFindOneFeature() {
  return {
    id: 1,
    name: 'Feature 1',
    organizationId: 1,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
}
