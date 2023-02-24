import { Module } from '@nestjs/common';
import { PermissionFeaturesService } from './permission-features.service';
import { PermissionFeaturesController } from './permission-features.controller';
import { PrismaService } from '../prisma.service';

@Module({
  controllers: [PermissionFeaturesController],
  providers: [PermissionFeaturesService, PrismaService],
})
export class PermissionFeaturesModule {}
