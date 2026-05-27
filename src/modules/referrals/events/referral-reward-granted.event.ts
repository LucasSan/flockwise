export class ReferralRewardGrantedEvent {
  constructor(
    public readonly organizationId: number,
    public readonly referralId: number,
    public readonly referrerUserId: number,
    public readonly referrerEmail: string,
    public readonly referrerName: string,
    public readonly candidateName: string,
    public readonly points: number,
    public readonly rewardedAt: Date,
  ) {}
}
