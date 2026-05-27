import { Module } from '@nestjs/common';
import { RewardProductsController } from './controller/reward-products.controller';
import { RewardProductsService } from './services/reward-products.service';
import { RewardProductsRepository } from './repository/reward-products.repository';

@Module({
  controllers: [RewardProductsController],
  providers: [RewardProductsService, RewardProductsRepository],
  exports: [RewardProductsService],
})
export class RewardProductsModule {}
