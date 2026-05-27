import { Module } from '@nestjs/common';
import { UserPointsController } from './controller/user-points.controller';
import { UserPointsService } from './services/user-points.service';
import { UserPointsRepository } from './repository/user-points.repository';

@Module({
  controllers: [UserPointsController],
  providers: [UserPointsService, UserPointsRepository],
  exports: [UserPointsService],
})
export class UserPointsModule {}
