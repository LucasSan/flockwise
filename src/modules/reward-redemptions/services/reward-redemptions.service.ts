import { Injectable, NotFoundException } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { RedemptionStatusEnum } from '@prisma/client';
import { User } from '@modules/users/entities/user.entity';
import { CreateRedemptionDto, UpdateRedemptionStatusDto } from '../dto/reward-redemption.dto';
import { RewardRedemptionResponseDto } from '../dto/reward-redemptionResponse.dto';
import { RewardRedemptionsRepository } from '../repository/reward-redemptions.repository';
import { RewardRedeemedEvent } from '../events/reward-redeemed.event';
import { PaginatedServiceResponse, QueryParams } from '@common/interfaces/reusable';

@Injectable()
export class RewardRedemptionsService {
  constructor(
    private readonly repository: RewardRedemptionsRepository,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async redeem(dto: CreateRedemptionDto, user: User): Promise<RewardRedemptionResponseDto> {
    const redemption = await this.repository.redeem(dto, user);
    const full = await this.repository.findOne(redemption.id, user);

    this.eventEmitter.emit(
      'reward.redeemed',
      new RewardRedeemedEvent(
        user.organizationId,
        redemption.id,
        user.id,
        full.user.name,
        full.user.email,
        full.product.name,
        redemption.pointsUsed,
        redemption.deliveryInfo ?? null,
        redemption.createdAt,
      ),
    );

    return full;
  }

  async findAll(
    user: User,
    queryParams?: QueryParams,
    onlyMine = false,
  ): Promise<PaginatedServiceResponse<RewardRedemptionResponseDto>> {
    const where = onlyMine ? { userId: user.id } : {};
    return this.repository.findAll(where, user, queryParams);
  }

  async findOne(id: number, user: User): Promise<RewardRedemptionResponseDto> {
    const redemption = await this.repository.findOne(id, user);
    if (!redemption) throw new NotFoundException('Redemption not found');
    return redemption;
  }

  async updateStatus(
    id: number,
    dto: UpdateRedemptionStatusDto,
    user: User,
  ): Promise<RewardRedemptionResponseDto> {
    await this.findOne(id, user);
    await this.repository.updateStatus(id, dto.status, user);
    return this.repository.findOne(id, user);
  }
}
