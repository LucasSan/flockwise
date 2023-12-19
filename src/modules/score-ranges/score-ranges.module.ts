import { Module } from '@nestjs/common';
import { ScoreRangesService } from './score-ranges.service';
import { ScoreRangesController } from './score-ranges.controller';
import { PrismaService } from '@database/prisma.service';

@Module({
  controllers: [ScoreRangesController],
  providers: [ScoreRangesService, PrismaService],
})
export class ScoreRangesModule {}
