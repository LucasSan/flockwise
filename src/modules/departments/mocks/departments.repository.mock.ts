import { Department } from '@prisma/client';

export function mockFindAllRepositoryDepartments() {
  return [
    {
      id: 8,
      name: 'Department',
      level: '1.0.0.0',
      createdAt: new Date(),
      updatedAt: new Date(),
      organizationId: 1,
    },
  ];
}

export function mockFindOneRepositoryDepartments() {
  return {
    id: 8,
    name: 'Department',
    level: '1.0.0.0',
    createdAt: new Date(),
    updatedAt: new Date(),
    organizationId: 1,
  };
}

export function mockCreateRepositoryDepartments(): Department {
  return {
    id: 1,
    name: 'Team Work',
    createdAt: new Date(),
    updatedAt: new Date(),
    level: '1.0.0.0',
    organizationId: 1,
  };
}
