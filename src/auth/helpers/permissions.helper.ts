export type PermissionEntry = {
  feature: string;
  permission: string[];
};

export function buildPermissions(permissionsData: any): PermissionEntry[] {
  const permissions: PermissionEntry[] = [];
  if (!permissionsData?.UserPerfil?.perfilPermissions) return permissions;

  for (const perfilPermission of permissionsData.UserPerfil.perfilPermissions) {
    const featureName = perfilPermission.permissionFeature.feature.name;
    const permissionName = perfilPermission.permissionFeature.permission.name;

    const existing = permissions.find((p) => p.feature === featureName);
    if (!existing) {
      permissions.push({ feature: featureName, permission: [permissionName] });
    } else {
      existing.permission.push(permissionName);
    }
  }

  return permissions;
}
