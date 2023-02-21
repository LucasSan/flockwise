import { PartialType } from '@nestjs/mapped-types';
import { CreateEvaluationItemCompetenceDto } from './create-evaluation-item-competence.dto';

export class UpdateEvaluationItemCompetenceDto extends PartialType(
  CreateEvaluationItemCompetenceDto,
) {
  evaluationId?: number;
  itemCompetenceId?: number;
  scoreRangeId?: number;
  partialScore?: number;
}
