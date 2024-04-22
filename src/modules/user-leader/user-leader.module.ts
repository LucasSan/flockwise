import { Module } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { UserLeaderService } from './services/user-leader.service';
import { UserLeaderRepository } from './repository/user-leader.repository';

@Module({
  controllers: [],
  providers: [UserLeaderService, PrismaService, UserLeaderRepository],
})
export class UserLeaderModule {}
