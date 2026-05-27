export class EvaluationCreatedEvent {
  constructor(
    public readonly organizationId: number,
    public readonly userEmail: string,
    public readonly userName: string,
    public readonly evaluatorId: number,
  ) {}
}
