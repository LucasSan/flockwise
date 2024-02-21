import { Module } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { CompetenceTypesService } from './service/competence-types.service';
import { CompetenceTypesRepository } from './repository/competence-types.repository';
import { CompetenceTypesController } from './controller/competence-types.controller';

@Module({
  controllers: [CompetenceTypesController],
  providers: [CompetenceTypesService, PrismaService, CompetenceTypesRepository],
})
export class CompetenceTypesModule {}
