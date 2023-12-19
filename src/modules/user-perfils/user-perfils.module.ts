import { Module } from '@nestjs/common';
import { UserPerfilsService } from './services/user-perfils.service';
import { UserPerfilsController } from './controller/user-perfils.controller';
import { PrismaService } from '@database/prisma.service';

@Module({
  controllers: [UserPerfilsController],
  providers: [UserPerfilsService, PrismaService],
})
export class UserPerfilsModule {}
