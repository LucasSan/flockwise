import { Module } from '@nestjs/common';
import { PerfilPermissionsService } from './services/perfil-permissions.service';
import { PerfilPermissionsController } from './controller/perfil-permissions.controller';
import { PrismaService } from '@database/prisma.service';
import { PerfilPermissionsRepository } from './repository/perfil-permissions.repository';

@Module({
  controllers: [PerfilPermissionsController],
  providers: [
    PerfilPermissionsService,
    PrismaService,
    PerfilPermissionsRepository,
  ],
})
export class PerfilPermissionsModule {}
