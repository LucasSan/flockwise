import { Module } from '@nestjs/common';
import { OrganizationService } from './services/organization.service';
import { OrganizationController } from './controller/organization.controller';
import { PrismaService } from '@database/prisma.service';
import { OrganizationRepository } from './repository/organization.repository';

@Module({
  controllers: [OrganizationController],
  providers: [OrganizationService, PrismaService, OrganizationRepository],
})
export class OrganizationModule {}
