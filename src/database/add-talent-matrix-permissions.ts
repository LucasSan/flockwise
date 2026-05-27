/**
 * One-time migration script to add Talent Matrix feature + permissions
 * to all existing organizations without wiping data.
 *
 * Run with: node -r ts-node/register src/database/add-talent-matrix-permissions.ts
 * Or via ts-node directly if available.
 */

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const FEATURE_NAME = 'Talent Matrix';
const PERM_LIST = 'talent-matrix:list';
const PERM_UPDATE = 'talent-matrix:update';

async function main() {
  const organizations = await prisma.organization.findMany();
  console.log(`Found ${organizations.length} organization(s)`);

  // Ensure global permissions exist (shared across orgs in this schema)
  let permList = await prisma.permissions.findFirst({ where: { name: PERM_LIST } });
  if (!permList) {
    permList = await prisma.permissions.create({
      data: { name: PERM_LIST, description: 'List Talent Matrix' },
    });
    console.log(`Created permission: ${PERM_LIST} (id=${permList.id})`);
  } else {
    console.log(`Permission already exists: ${PERM_LIST} (id=${permList.id})`);
  }

  let permUpdate = await prisma.permissions.findFirst({ where: { name: PERM_UPDATE } });
  if (!permUpdate) {
    permUpdate = await prisma.permissions.create({
      data: { name: PERM_UPDATE, description: 'Update Talent Matrix' },
    });
    console.log(`Created permission: ${PERM_UPDATE} (id=${permUpdate.id})`);
  } else {
    console.log(`Permission already exists: ${PERM_UPDATE} (id=${permUpdate.id})`);
  }

  for (const org of organizations) {
    console.log(`\nProcessing org: "${org.name}" (id=${org.id})`);

    // Create Feature for this org if it doesn't exist
    let feature = await prisma.feature.findFirst({
      where: { name: FEATURE_NAME, organizationId: org.id },
    });
    if (!feature) {
      feature = await prisma.feature.create({
        data: { name: FEATURE_NAME, organizationId: org.id, isActive: true },
      });
      console.log(`  Created feature (id=${feature.id})`);
    } else {
      console.log(`  Feature already exists (id=${feature.id})`);
    }

    // Create PermissionFeature entries if they don't exist
    let pfList = await prisma.permissionFeature.findFirst({
      where: { featureId: feature.id, permissionId: permList.id },
    });
    if (!pfList) {
      pfList = await prisma.permissionFeature.create({
        data: { featureId: feature.id, permissionId: permList.id },
      });
      console.log(`  Created PermissionFeature: list (id=${pfList.id})`);
    } else {
      console.log(`  PermissionFeature list already exists (id=${pfList.id})`);
    }

    let pfUpdate = await prisma.permissionFeature.findFirst({
      where: { featureId: feature.id, permissionId: permUpdate.id },
    });
    if (!pfUpdate) {
      pfUpdate = await prisma.permissionFeature.create({
        data: { featureId: feature.id, permissionId: permUpdate.id },
      });
      console.log(`  Created PermissionFeature: update (id=${pfUpdate.id})`);
    } else {
      console.log(`  PermissionFeature update already exists (id=${pfUpdate.id})`);
    }

    // Assign to each perfil in this org
    const perfils = await prisma.userPerfil.findMany({ where: { organizationId: org.id } });
    for (const perfil of perfils) {
      const name = perfil.name.toLowerCase();
      const permsToAssign: typeof pfList[] = [];

      if (name === 'god' || name === 'admin') {
        permsToAssign.push(pfList, pfUpdate);
      } else {
        // User: read-only
        permsToAssign.push(pfList);
      }

      for (const pf of permsToAssign) {
        const exists = await prisma.perfilPermissions.findFirst({
          where: { perfilId: perfil.id, permissionFeatureId: pf.id },
        });
        if (!exists) {
          await prisma.perfilPermissions.create({
            data: { perfilId: perfil.id, permissionFeatureId: pf.id },
          });
          console.log(`  Assigned ${pf.id === pfList.id ? PERM_LIST : PERM_UPDATE} → perfil "${perfil.name}"`);
        } else {
          console.log(`  Already assigned: ${pf.id === pfList.id ? PERM_LIST : PERM_UPDATE} → perfil "${perfil.name}"`);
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
