import { Module } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { ScoreService } from './score.service';

@Module({
  providers: [ScoreService, PrismaService],
})
export class ScoreModule {}
