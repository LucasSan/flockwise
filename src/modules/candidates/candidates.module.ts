import { Module } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { CandidatesController } from './controller/candidates.controller';
import { CandidatesService } from './services/candidates.service';
import { CandidatesRepository } from './repository/candidates.repository';

@Module({
  controllers: [CandidatesController],
  providers: [CandidatesService, CandidatesRepository, PrismaService],
  exports: [CandidatesService, CandidatesRepository],
})
export class CandidatesModule {}
