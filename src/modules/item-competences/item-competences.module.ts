import { Module } from '@nestjs/common';
import { ItemCompetencesService } from './services/item-competences.service';
import { ItemCompetencesController } from './controller/item-competences.controller';
import { PrismaService } from '@database/prisma.service';
import { ItemCompetencesRepository } from './repository/item-competences.repository';

@Module({
  controllers: [ItemCompetencesController],
  providers: [ItemCompetencesService, PrismaService, ItemCompetencesRepository],
  exports: [ItemCompetencesRepository],
})
export class ItemCompetencesModule {}
