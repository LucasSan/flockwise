import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { ScoreService } from './score.service';

@Module({
  providers: [ScoreService, PrismaService],
})
export class ScoreModule {}
