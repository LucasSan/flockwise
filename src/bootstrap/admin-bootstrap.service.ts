import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AdminBootstrapService implements OnApplicationBootstrap {
  private readonly logger = new Logger(AdminBootstrapService.name);

  constructor(private readonly prisma: PrismaService) {}

  async onApplicationBootstrap() {
    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;

    if (!email || !password) return;

    const userCount = await this.prisma.user.count();
    if (userCount > 0) return;

    this.logger.log('No users found — creating admin account from ADMIN_EMAIL/ADMIN_PASSWORD');

    const organization = await this.prisma.organization.create({
      data: { name: 'My Organization' },
    });

    await this.prisma.organizationConfig.create({
      data: { organizationId: organization.id, idpLeaderApproval: false },
    });

    const department = await this.prisma.department.create({
      data: { name: 'Administration', level: '1.0.0.0', organizationId: organization.id },
    });

    const role = await this.prisma.roles.create({
      data: { name: 'Administrator', departmentId: department.id },
    });

    const perfil = await this.prisma.userPerfil.create({
      data: { name: 'god', organizationId: organization.id },
    });

    await this.prisma.user.create({
      data: {
        name: 'Admin',
        email,
        password: await bcrypt.hash(password, 10),
        emailVerified: new Date(),
        isFirstLogin: false,
        isActive: true,
        organizationId: organization.id,
        departmentId: department.id,
        roleId: role.id,
        perfilId: perfil.id,
        startCompanyAt: new Date(),
      },
    });

    this.logger.log(`Admin account created: ${email}`);
  }
}
