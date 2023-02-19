export class CreateIdpDto {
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
