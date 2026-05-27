import { Module } from '@nestjs/common';
import { RewardRedemptionsController } from './controller/reward-redemptions.controller';
import { RewardRedemptionsService } from './services/reward-redemptions.service';
import { RewardRedemptionsRepository } from './repository/reward-redemptions.repository';
import { RewardRedeemedListener } from './listeners/reward-redeemed.listener';
import { MailerModule } from '@modules/mailer/mailer.module';

@Module({
  imports: [MailerModule],
  controllers: [RewardRedemptionsController],
  providers: [RewardRedemptionsService, RewardRedemptionsRepository, RewardRedeemedListener],
})
export class RewardRedemptionsModule {}
