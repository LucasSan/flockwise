import { Module } from '@nestjs/common';
import { EvaluationTypesService } from './services/evaluation-types.service';
import { EvaluationTypesController } from './controller/evaluation-types.controller';
import { PrismaService } from '@database/prisma.service';
import { EvaluationTypesRepository } from './repository/evaluation-type.repository';

@Module({
  controllers: [EvaluationTypesController],
  providers: [EvaluationTypesService, PrismaService, EvaluationTypesRepository],
})
export class EvaluationTypesModule {}
