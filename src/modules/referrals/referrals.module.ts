import { Module } from '@nestjs/common';
import { PrismaService } from '@database/prisma.service';
import { MailerModule } from '@modules/mailer/mailer.module';
import { ReferralsController } from './controller/referrals.controller';
import { ReferralsService } from './services/referrals.service';
import { ReferralsRepository } from './repository/referrals.repository';
import { ReferralCreatedListener } from './listeners/referral-created.listener';
import { ApplicationStageChangedListener } from './listeners/application-stage-changed.listener';
import { ReferralRewardGrantedListener } from './listeners/referral-reward-granted.listener';

@Module({
  imports: [MailerModule],
  controllers: [ReferralsController],
  providers: [
    ReferralsService,
    ReferralsRepository,
    PrismaService,
    ReferralCreatedListener,
    ApplicationStageChangedListener,
    ReferralRewardGrantedListener,
  ],
})
export class ReferralsModule {}
