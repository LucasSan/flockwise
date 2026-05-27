import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { ConfigService } from '@nestjs/config';
import { MailerService } from '@modules/mailer/services/mailer.service';
import { MessageTemplateEnum } from '@prisma/client';
import { ReferralRewardGrantedEvent } from '../events/referral-reward-granted.event';

@Injectable()
export class ReferralRewardGrantedListener {
  private readonly logger = new Logger(ReferralRewardGrantedListener.name);

  constructor(
    private readonly mailerService: MailerService,
    private readonly configService: ConfigService,
  ) {}

  @OnEvent('referral.reward-granted', { async: true })
  async handle(event: ReferralRewardGrantedEvent): Promise<void> {
    this.logger.log(
      `Referral #${event.referralId}: granting ${event.points}pts to user #${event.referrerUserId}`,
    );

    try {
      await this.mailerService.sendMail({
        organizationId: event.organizationId,
        messageType: MessageTemplateEnum.REWARD_REDEEMED,
        recipients: [{ name: event.referrerName, address: event.referrerEmail }],
        placeholderReplacements: {
          userName: event.referrerName,
          userEmail: event.referrerEmail,
          candidateName: event.candidateName,
          pointsAwarded: String(event.points),
          rewardedAt: event.rewardedAt.toISOString(),
          referralId: String(event.referralId),
        },
      });
    } catch (err: any) {
      this.logger.error(
        { referralId: event.referralId, err: err?.message },
        'Failed to send referral reward notification email',
      );
    }
  }
}
