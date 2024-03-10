import { Module } from '@nestjs/common';
import { PerfilPermissionsService } from './services/perfil-permissions.service';
import { PerfilPermissionsController } from './controller/perfil-permissions.controller';
import { PrismaService } from '@database/prisma.service';
import { PerfilPermissionsRepository } from './repository/perfil-permissions.repository';
import { PermissionsService } from '@modules/permissions/services/permissions.service';
import { PermissionsRepository } from '@modules/permissions/repository/permissions.repository';
import { PermissionFeaturesService } from '@modules/permission-features/services/permission-features.service';
import { PermissionFeaturesRepository } from '@modules/permission-features/repository/permission-features.repository';
import { UserPerfilsService } from '@modules/user-perfils/services/user-perfils.service';
import { UserPerfilsRepository } from '@modules/user-perfils/repository/user-perfils.repository';

@Module({
  controllers: [PerfilPermissionsController],
  providers: [
    PermissionsService,
    PermissionFeaturesService,
    UserPerfilsService,
    PerfilPermissionsService,
    UserPerfilsRepository,
    PermissionFeaturesRepository,
    PermissionsRepository,
    PrismaService,
    PerfilPermissionsRepository,
  ],
})
export class PerfilPermissionsModule {}
