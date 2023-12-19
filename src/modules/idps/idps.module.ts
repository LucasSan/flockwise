import { Module } from '@nestjs/common';
import { IdpService } from './services/idps.service';
import { IdpsController } from './controller/idps.controller';
import { PrismaService } from '@database/prisma.service';
import { IdpRepository } from './repository/idps.repository';

@Module({
  controllers: [IdpsController],
  providers: [IdpService, PrismaService, IdpRepository],
})
export class IdpsModule {}
