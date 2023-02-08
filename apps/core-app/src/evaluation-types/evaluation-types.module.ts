import { Module } from '@nestjs/common';
import { EvaluationTypesService } from './evaluation-types.service';
import { EvaluationTypesController } from './evaluation-types.controller';
import { PrismaService } from '../prisma.service';

@Module({
  controllers: [EvaluationTypesController],
  providers: [EvaluationTypesService, PrismaService],
})
export class EvaluationTypesModule {}
