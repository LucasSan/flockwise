import { Module } from '@nestjs/common';
import { PermissionFeaturesService } from './services/permission-features.service';
import { PermissionFeaturesController } from './controller/permission-features.controller';
import { PrismaService } from '@database/prisma.service';
import { PermissionFeaturesRepository } from './repository/permission-features.repository';

@Module({
  controllers: [PermissionFeaturesController],
  providers: [
    PermissionFeaturesService,
    PrismaService,
    PermissionFeaturesRepository,
  ],
})
export class PermissionFeaturesModule {}
