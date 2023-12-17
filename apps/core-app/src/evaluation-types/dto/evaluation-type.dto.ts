import { EvaluationTypeEnum } from '@prisma/client';

export class EvaluationTypeDto {
  name: EvaluationTypeEnum;
  weight: number;
  organizationId: number;
}
