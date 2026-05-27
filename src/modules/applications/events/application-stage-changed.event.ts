export class ApplicationStageChangedEvent {
  constructor(
    public readonly organizationId: number,
    public readonly applicationId: number,
    public readonly candidateId: number,
    public readonly previousStageId: number,
    public readonly newStageId: number,
    public readonly recruiterId: number,
  ) {}
}
