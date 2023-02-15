import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function main() {
  const organization = await prisma.organization.upsert({
    where: {  name: 'Organization Demo' },
    update: {},
    create: {
      name: 'Organization Demo',
    },
  });

  const department = await prisma.department.upsert({
    where: { name: 'Department Demo' },
    update: {},
    create: {
      name: 'Department Demo',
      level: '1.0.0.0',
      organizationId: organization.id,
    },
  });

  const roles = await prisma.roles.upsert({
    where: { name: 'Admin' },
    update: {},
    create: {
      name: 'Admin',
      departmentId: department.id,
    },
  });

  const user = await prisma.user.upsert({
    where: { email: 'alice@prisma.io' },
    update: {},
    create: {
      name: 'Lucas',
      email: 'lucas@gmail.com',
      emailVerified: new Date(),
      password: '123456',
      image: 'https://avatars.githubusercontent.com/u/25294569?v=4',
      organizationId: organization.id,
      departmentId: department.id,
      roleId: roles.id,
      isActive: true,
      startCompanyAt: new Date(),
    },
  });
}
main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
