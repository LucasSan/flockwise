import { Module } from '@nestjs/common';
import { CompetencesService } from './services/competences.service';
import { CompetencesController } from './controller/competences.controller';
import { PrismaService } from '@database/prisma.service';
import { CompetencesRepository } from './repository/competences.repository';

@Module({
  controllers: [CompetencesController],
  providers: [CompetencesService, PrismaService, CompetencesRepository],
})
export class CompetencesModule {}
