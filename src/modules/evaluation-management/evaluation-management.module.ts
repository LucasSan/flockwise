import { Module } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { EvaluationManagementController } from './controller/evaluation-management.controller';
import { EvaluationManagementService } from './services/evaluation-management.service';
import { EvaluationManagementRepository } from './repository/evaluation-management.repository';

@Module({
  controllers: [EvaluationManagementController],
  providers: [
    EvaluationManagementService,
    PrismaService,
    EvaluationManagementRepository,
  ],
})
export class EvaluationManagementModule {}
