/**
 * One-time migration script to add ATS features + permissions
 * (Candidates, Applications, Hiring Stages, Social Analysis)
 * to all existing organizations without wiping data.
 *
 * Run with: npx ts-node -r tsconfig-paths/register src/database/add-ats-permissions.ts
 */

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const ATS_FEATURES: {
  name: string;
  perms: { action: string; description: string }[];
  godAdminOnly?: boolean;
}[] = [
  {
    name: 'Candidates',
    perms: [
      { action: 'list',   description: 'List Candidates' },
      { action: 'create', description: 'Create Candidates' },
      { action: 'update', description: 'Update Candidates' },
      { action: 'delete', description: 'Delete Candidates' },
    ],
  },
  {
    name: 'Applications',
    perms: [
      { action: 'list',   description: 'List Applications' },
      { action: 'create', description: 'Create Applications' },
      { action: 'update', description: 'Update Applications' },
      { action: 'delete', description: 'Delete Applications' },
    ],
  },
  {
    name: 'Hiring Stages',
    perms: [
      { action: 'list',   description: 'List Hiring Stages' },
      { action: 'create', description: 'Create Hiring Stages' },
      { action: 'update', description: 'Update Hiring Stages' },
      { action: 'delete', description: 'Delete Hiring Stages' },
    ],
  },
  {
    name: 'Social Analysis',
    perms: [
      { action: 'list',   description: 'List Social Analysis' },
      { action: 'create', description: 'Create Social Analysis' },
    ],
    godAdminOnly: true,
  },
];

function permKey(featureName: string, action: string): string {
  return `${featureName.toLowerCase().replace(/ /g, '-')}:${action}`;
}

async function main() {
  const organizations = await prisma.organization.findMany();
  console.log(`Found ${organizations.length} organization(s)\n`);

  // 1. Ensure global Permission rows exist (shared across orgs)
  const permRowMap = new Map<string, { id: number }>();
  for (const feat of ATS_FEATURES) {
    for (const perm of feat.perms) {
      const key = permKey(feat.name, perm.action);
      let row = await prisma.permissions.findFirst({ where: { name: key } });
      if (!row) {
        row = await prisma.permissions.create({ data: { name: key, description: perm.description } });
        console.log(`Created permission: ${key} (id=${row.id})`);
      } else {
        console.log(`Permission already exists: ${key} (id=${row.id})`);
      }
      permRowMap.set(key, row);
    }
  }

  // 2. Per-org: create Feature + PermissionFeature + PerfilPermissions
  for (const org of organizations) {
    console.log(`\nProcessing org: "${org.name}" (id=${org.id})`);

    const perfils = await prisma.userPerfil.findMany({ where: { organizationId: org.id } });

    for (const feat of ATS_FEATURES) {
      let feature = await prisma.feature.findFirst({
        where: { name: feat.name, organizationId: org.id },
      });
      if (!feature) {
        feature = await prisma.feature.create({
          data: { name: feat.name, organizationId: org.id, isActive: true },
        });
        console.log(`  Created feature "${feat.name}" (id=${feature.id})`);
      } else {
        console.log(`  Feature "${feat.name}" already exists (id=${feature.id})`);
      }

      for (const perm of feat.perms) {
        const key = permKey(feat.name, perm.action);
        const permRow = permRowMap.get(key)!;

        let pf = await prisma.permissionFeature.findFirst({
          where: { featureId: feature.id, permissionId: permRow.id },
        });
        if (!pf) {
          pf = await prisma.permissionFeature.create({
            data: { featureId: feature.id, permissionId: permRow.id },
          });
          console.log(`  Created PermissionFeature: ${key} (id=${pf.id})`);
        } else {
          console.log(`  PermissionFeature already exists: ${key} (id=${pf.id})`);
        }

        // Assign to perfils
        for (const perfil of perfils) {
          const name = perfil.name.toLowerCase();
          const shouldAssign =
            name === 'god' ||
            name === 'admin' ||
            (!feat.godAdminOnly && name !== 'user');  // recruiter-like profiles get ATS access

          if (!shouldAssign) continue;

          const exists = await prisma.perfilPermissions.findFirst({
            where: { perfilId: perfil.id, permissionFeatureId: pf.id },
          });
          if (!exists) {
            await prisma.perfilPermissions.create({
              data: { perfilId: perfil.id, permissionFeatureId: pf.id },
            });
            console.log(`  Assigned ${key} → perfil "${perfil.name}"`);
          } else {
            console.log(`  Already assigned: ${key} → perfil "${perfil.name}"`);
          }
        }
      }
    }
  }

  console.log('\nDone!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
