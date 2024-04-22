import { Module } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { UserPairService } from './services/user-pair.service';
import { UserPairRepository } from './repository/user-pair.repository';

@Module({
  controllers: [],
  providers: [UserPairService, PrismaService, UserPairRepository],
})
export class UserPairModule {}
