import { Module } from '@nestjs/common';
import { DepartmentsService } from './services/departments.service';
import { DepartmentsController } from './controller/departments.controller';
import { PrismaService } from '@database/prisma.service';
import { DepartmentsRepository } from './repository/departments.repository';

@Module({
  controllers: [DepartmentsController],
  providers: [DepartmentsService, PrismaService, DepartmentsRepository],
})
export class DepartmentsModule {}
