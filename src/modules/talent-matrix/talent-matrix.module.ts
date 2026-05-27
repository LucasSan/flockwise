import { Module } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { TalentMatrixController } from './controller/talent-matrix.controller';
import { TalentMatrixService } from './services/talent-matrix.service';
import { TalentMatrixRepository } from './repository/talent-matrix.repository';

@Module({
  controllers: [TalentMatrixController],
  providers: [TalentMatrixService, TalentMatrixRepository, PrismaService],
})
export class TalentMatrixModule {}
