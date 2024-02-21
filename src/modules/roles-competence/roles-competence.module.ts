import { Module } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { RolesCompetenceController } from './controller/roles-competence.controller';
import { RolesCompetenceService } from './services/roles-competence.service';
import { RolesCompetenceRepository } from './repository/roles-competence.repository';

@Module({
  controllers: [RolesCompetenceController],
  providers: [RolesCompetenceService, PrismaService, RolesCompetenceRepository],
})
export class RolesCompetenceModule {}
