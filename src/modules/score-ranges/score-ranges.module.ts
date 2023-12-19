import { Module } from '@nestjs/common';
import { ScoreRangesService } from './services/score-ranges.service';
import { ScoreRangesController } from './controller/score-ranges.controller';
import { PrismaService } from '@database/prisma.service';
import { ScoreRangesRepository } from './repository/score-ranges.repository';

@Module({
  controllers: [ScoreRangesController],
  providers: [ScoreRangesService, PrismaService, ScoreRangesRepository],
})
export class ScoreRangesModule {}
