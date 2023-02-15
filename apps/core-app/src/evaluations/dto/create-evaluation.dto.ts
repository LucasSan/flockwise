export class CreateEvaluationDto {
  evaluationCycleId: number;
  userId: number;
  evaluatorId: number;
  evaluationTypeId: number;
  partialFinalScore?: number;
}
