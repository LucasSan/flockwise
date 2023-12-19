import { Module } from '@nestjs/common';
import { FeaturesService } from './services/features.service';
import { FeaturesController } from './controller/features.controller';
import { PrismaService } from '@database/prisma.service';
import { FeaturesRepository } from './repository/features.repository';

@Module({
  controllers: [FeaturesController],
  providers: [FeaturesService, PrismaService, FeaturesRepository],
})
export class FeaturesModule {}
