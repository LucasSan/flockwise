import { Module } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { HiringStagesController } from './controller/hiring-stages.controller';
import { HiringStagesService } from './services/hiring-stages.service';
import { HiringStagesRepository } from './repository/hiring-stages.repository';

@Module({
  controllers: [HiringStagesController],
  providers: [HiringStagesService, HiringStagesRepository, PrismaService],
  exports: [HiringStagesService],
})
export class HiringStagesModule {}
