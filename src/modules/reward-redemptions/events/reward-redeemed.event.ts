export class RewardRedeemedEvent {
  constructor(
    public readonly organizationId: number,
    public readonly redemptionId: number,
    public readonly userId: number,
    public readonly userName: string,
    public readonly userEmail: string,
    public readonly productName: string,
    public readonly pointsUsed: number,
    public readonly deliveryInfo: string | null,
    public readonly redeemedAt: Date,
  ) {}
}
