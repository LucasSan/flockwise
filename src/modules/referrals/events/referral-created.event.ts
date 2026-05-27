export class ReferralCreatedEvent {
  constructor(
    public readonly organizationId: number,
    public readonly referralId: number,
    public readonly referrerUserId: number,
    public readonly candidateName: string,
    public readonly candidateEmail: string,
    public readonly jobTitle: string,
    public readonly cvUrl: string | null,
  ) {}
}
