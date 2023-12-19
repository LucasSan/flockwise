import { Module } from '@nestjs/common';
import { PermissionsService } from './services/permissions.service';
import { PermissionsController } from './controller/permissions.controller';
import { PrismaService } from '@database/prisma.service';
import { PermissionsRepository } from './repository/permissions.repository';

@Module({
  controllers: [PermissionsController],
  providers: [PermissionsService, PrismaService, PermissionsRepository],
})
export class PermissionsModule {}
