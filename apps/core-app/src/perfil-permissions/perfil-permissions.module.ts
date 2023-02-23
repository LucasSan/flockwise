import { Module } from '@nestjs/common';
import { PerfilPermissionsService } from './perfil-permissions.service';
import { PerfilPermissionsController } from './perfil-permissions.controller';
import { PrismaService } from '../prisma.service';

@Module({
  controllers: [PerfilPermissionsController],
  providers: [PerfilPermissionsService, PrismaService],
})
export class PerfilPermissionsModule {}
