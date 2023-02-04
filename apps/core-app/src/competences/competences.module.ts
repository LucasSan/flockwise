import { Module } from '@nestjs/common';
import { CompetencesService } from './competences.service';
import { CompetencesController } from './competences.controller';
import { PrismaService } from '../prisma.service';

@Module({
  controllers: [CompetencesController],
  providers: [CompetencesService, PrismaService],
})
export class CompetencesModule {}
