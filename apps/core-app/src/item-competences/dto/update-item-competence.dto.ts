import { PartialType } from '@nestjs/mapped-types';
import { CreateItemCompetenceDto } from './create-item-competence.dto';

export class UpdateItemCompetenceDto extends PartialType(
  CreateItemCompetenceDto,
) {
  name: string;
  competenceId: number;
  weight: number;
}
