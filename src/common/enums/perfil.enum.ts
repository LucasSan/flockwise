export enum SuperUserPerfilName {
  GOD = 'god',
  ADMIN = 'admin',
}

export function isSuperUser(perfilName: string | undefined | null): boolean {
  const lower = perfilName?.toLowerCase();
  return lower === SuperUserPerfilName.GOD || lower === SuperUserPerfilName.ADMIN;
}
