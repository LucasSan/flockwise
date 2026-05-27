import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { PrismaService } from '@database/prisma.service';
import { ReferralCreatedEvent } from '../events/referral-created.event';
import { ReferralsRepository } from '../repository/referrals.repository';

@Injectable()
export class ReferralCreatedListener {
  private readonly logger = new Logger(ReferralCreatedListener.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly referralsRepo: ReferralsRepository,
  ) {}

  @OnEvent('referral.created', { async: true })
  async handle(event: ReferralCreatedEvent): Promise<void> {
    this.logger.log(
      `Referral #${event.referralId}: creating/linking candidate ${event.candidateEmail}`,
    );

    try {
      let candidate = await this.prisma.candidate.findFirst({
        where: { email: event.candidateEmail, organizationId: event.organizationId },
      });

      if (!candidate) {
        candidate = await this.prisma.candidate.create({
          data: {
            organizationId: event.organizationId,
            name: event.candidateName,
            email: event.candidateEmail,
            cvUrl: event.cvUrl,
            socialAnalysisConsent: false,
          },
        });
        this.logger.log(`Created candidate #${candidate.id} for referral #${event.referralId}`);
      } else {
        this.logger.log(`Linked existing candidate #${candidate.id} to referral #${event.referralId}`);
      }

      await this.referralsRepo.linkCandidate(event.referralId, candidate.id, event.organizationId);
    } catch (err: any) {
      this.logger.error(
        { referralId: event.referralId, err: err?.message },
        'Failed to create/link candidate for referral',
      );
    }
  }
}
