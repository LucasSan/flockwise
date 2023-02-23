import { Module } from '@nestjs/common';
import { UserPermissionsService } from './user-permissions.service';
import { UserPermissionsController } from './user-permissions.controller';
import { PrismaService } from '../prisma.service';

@Module({
  controllers: [UserPermissionsController],
  providers: [UserPermissionsService, PrismaService],
})
export class UserPermissionsModule {}
