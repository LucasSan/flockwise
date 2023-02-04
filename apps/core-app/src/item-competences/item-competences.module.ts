import { Module } from '@nestjs/common';
import { ItemCompetencesService } from './item-competences.service';
import { ItemCompetencesController } from './item-competences.controller';
import { PrismaService } from '../prisma.service';

@Module({
  controllers: [ItemCompetencesController],
  providers: [ItemCompetencesService, PrismaService],
})
export class ItemCompetencesModule {}
