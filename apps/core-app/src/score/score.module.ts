import { Module } from '@nestjs/common';
import { ItemCompetencesService } from '../item-competences/item-competences.service';
import { PrismaService } from '../prisma.service';
import { ScoreService } from './score.service';

@Module({
  providers: [ScoreService, ItemCompetencesService, PrismaService],
})
export class ScoreModule {}
