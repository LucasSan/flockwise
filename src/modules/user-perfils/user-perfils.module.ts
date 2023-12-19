import { Module } from '@nestjs/common';
import { UserPerfilsService } from './user-perfils.service';
import { UserPerfilsController } from './user-perfils.controller';
import { PrismaService } from '@database/prisma.service';

@Module({
  controllers: [UserPerfilsController],
  providers: [UserPerfilsService, PrismaService],
})
export class UserPerfilsModule {}
