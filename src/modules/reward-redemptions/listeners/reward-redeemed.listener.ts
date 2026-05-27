import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { ConfigService } from '@nestjs/config';
import { MailerService } from '@modules/mailer/services/mailer.service';
import { RewardRedeemedEvent } from '../events/reward-redeemed.event';
import { MessageTemplateEnum } from '@prisma/client';

@Injectable()
export class RewardRedeemedListener {
  private readonly logger = new Logger(RewardRedeemedListener.name);

  constructor(
    private readonly mailerService: MailerService,
    private readonly configService: ConfigService,
  ) {}

  @OnEvent('reward.redeemed', { async: true })
  async handle(event: RewardRedeemedEvent): Promise<void> {
    this.logger.log(
      `Redemption #${event.redemptionId}: user ${event.userId} redeemed "${event.productName}" (${event.pointsUsed}pts)`,
    );

    const adminEmail = this.configService.get<string>('ADMIN_NOTIFICATION_EMAIL');
    if (!adminEmail) {
      this.logger.warn('ADMIN_NOTIFICATION_EMAIL not set — redemption email skipped');
      return;
    }

    try {
      await this.mailerService.sendMail({
        organizationId: event.organizationId,
        messageType: MessageTemplateEnum.REWARD_REDEEMED,
        recipients: [{ name: 'Admin', address: adminEmail }],
        placeholderReplacements: {
          userName: event.userName,
          userEmail: event.userEmail,
          productName: event.productName,
          pointsUsed: String(event.pointsUsed),
          deliveryInfo: event.deliveryInfo ?? 'Not provided',
          redeemedAt: event.redeemedAt.toISOString(),
          redemptionId: String(event.redemptionId),
        },
      });
    } catch (err: any) {
      // Email failures must never break the redemption flow
      this.logger.error(
        { redemptionId: event.redemptionId, err: err?.message },
        'Failed to send redemption notification email',
      );
    }
  }
}
