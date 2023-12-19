import { PartialType } from '@nestjs/mapped-types';
import { CreateScoreRangeDto } from './create-score-range.dto';

export class UpdateScoreRangeDto extends PartialType(CreateScoreRangeDto) {
  name: string;
  score: number;
  organizationId: number;
  evaluationCycleId: number;
}
