import { Module } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { ScoreService } from './services/score.service';
import { ScoreRepository } from './repository/score.repository';

@Module({
  providers: [ScoreService, ScoreRepository, PrismaService],
  exports: [ScoreService],
})
export class ScoreModule {}
