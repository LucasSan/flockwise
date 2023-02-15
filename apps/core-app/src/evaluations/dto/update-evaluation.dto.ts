import { PartialType } from '@nestjs/mapped-types';
import { CreateEvaluationDto } from './create-evaluation.dto';

export class UpdateEvaluationDto extends PartialType(CreateEvaluationDto) {
  evaluationCycleId?: number;
  userId?: number;
  evaluatorId?: number;
  evaluationTypeId?: number;
  partialFinalScore?: number;
}
