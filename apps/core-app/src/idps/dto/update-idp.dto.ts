import { PartialType } from '@nestjs/mapped-types';
import { CreateIdpDto } from './create-idp.dto';

export class UpdateIdpDto extends PartialType(CreateIdpDto) {
  userId: number;
  evaluationCycleId?: number;
  competenceId?: number;
  itemCompetenceId?: number;
  description: string;
  startDate: Date;
  endDate: Date;
  progress: number;
  statusId: number;
}
