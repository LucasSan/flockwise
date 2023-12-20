import { Module } from '@nestjs/common';
import { UserPerfilsService } from './services/user-perfils.service';
import { UserPerfilsController } from './controller/user-perfils.controller';
import { PrismaService } from '@database/prisma.service';
import { UserPerfilsRepository } from './repository/user-perfils.repository';

@Module({
  controllers: [UserPerfilsController],
  providers: [UserPerfilsService, PrismaService, UserPerfilsRepository],
})
export class UserPerfilsModule {}
