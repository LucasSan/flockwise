import { Module } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { ApplicationsController } from './controller/applications.controller';
import { ApplicationsService } from './services/applications.service';
import { ApplicationsRepository } from './repository/applications.repository';
import { ApplicationStageChangedListener } from './listeners/application-stage-changed.listener';

@Module({
  controllers: [ApplicationsController],
  providers: [
    ApplicationsService,
    ApplicationsRepository,
    PrismaService,
    ApplicationStageChangedListener,
  ],
  exports: [ApplicationsService],
})
export class ApplicationsModule {}
