import { Module } from '@nestjs/common';
import { RolesService } from './services/roles.service';
import { RolesController } from './controller/roles.controller';
import { PrismaService } from '@database/prisma.service';
import { RolesRepository } from './repository/roles.repository';

@Module({
  controllers: [RolesController],
  providers: [RolesService, PrismaService, RolesRepository],
})
export class RolesModule {}
