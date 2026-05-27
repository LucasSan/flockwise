import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { ApplicationStatusEnum } from '@prisma/client';
import { PrismaService } from '@database/prisma.service';
import { ApplicationStageChangedEvent } from '@modules/applications/events/application-stage-changed.event';
import { ReferralsRepository } from '../repository/referrals.repository';

@Injectable()
export class ApplicationStageChangedListener {
  private readonly logger = new Logger(ApplicationStageChangedListener.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly referralsRepo: ReferralsRepository,
  ) {}

  @OnEvent('application.stage-changed', { async: true })
  async handle(event: ApplicationStageChangedEvent): Promise<void> {
    try {
      const application = await this.prisma.application.findFirst({
        where: { id: event.applicationId, organizationId: event.organizationId },
      });
      if (!application || application.status !== ApplicationStatusEnum.HIRED) return;

      const referral = await this.referralsRepo.findByCandidateId(
        event.candidateId,
        event.organizationId,
      );
      if (!referral) return;

      await this.referralsRepo.markHired(referral.id, event.organizationId);
      this.logger.log(`Referral #${referral.id} marked HIRED via application #${event.applicationId}`);
    } catch (err: any) {
      this.logger.error(
        { applicationId: event.applicationId, err: err?.message },
        'Failed to update referral status from application stage change',
      );
    }
  }
}
