export function mockFindAllPerfilPermissions() {
  return [
    {
      id: 1,
      perfilId: 1,
      permissionFeatureId: 1,
      permissionFeature: [
        {
          id: 1,
          permissionId: 1,
          createdAt: new Date(),
          updatedAt: new Date(),
          perfilPermissions: [
            {
              id: 1,
              perfilId: 1,
              permissionFeatureId: 1,
              createdAt: new Date(),
              updatedAt: new Date(),
            },
          ],
          permission: {
            id: 1,
            name: 'test',
            createdAt: new Date(),
            updatedAt: new Date(),
          },
        },
      ],
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];
}

export function mockFindOnePerfilPermission() {
  return {
    id: 1,
    perfilId: 1,
    permissionFeatureId: 1,
    permissionFeature: [
      {
        id: 1,
        permissionId: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
        perfilPermissions: [
          {
            id: 1,
            perfilId: 1,
            permissionFeatureId: 1,
            createdAt: new Date(),
            updatedAt: new Date(),
          },
        ],
        permission: {
          id: 1,
          name: 'test',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      },
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  };
}
