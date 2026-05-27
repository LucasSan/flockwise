import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { Referral, ReferralStatusEnum } from '@prisma/client';
import { User } from '@modules/users/entities/user.entity';
import { CreateReferralDto, UpdateReferralStatusDto } from '../dto/referral.dto';
import { ReferralResponseDto } from '../dto/referralResponse.dto';
import { ReferralsRepository } from '../repository/referrals.repository';
import { ReferralCreatedEvent } from '../events/referral-created.event';
import { ReferralRewardGrantedEvent } from '../events/referral-reward-granted.event';
import { PaginatedServiceResponse, QueryParams } from '@common/interfaces/reusable';

const VALID_TRANSITIONS: Partial<Record<ReferralStatusEnum, ReferralStatusEnum[]>> = {
  [ReferralStatusEnum.HIRED]:     [ReferralStatusEnum.PROBATION],
  [ReferralStatusEnum.PROBATION]: [ReferralStatusEnum.COMPLETED],
};

@Injectable()
export class ReferralsService {
  constructor(
    private readonly repository: ReferralsRepository,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async create(dto: CreateReferralDto, user: User): Promise<ReferralResponseDto> {
    const referral = await this.repository.create(dto, user);

    this.eventEmitter.emit(
      'referral.created',
      new ReferralCreatedEvent(
        user.organizationId,
        referral.id,
        user.id,
        dto.candidateName,
        dto.candidateEmail,
        dto.jobTitle,
        dto.cvUrl ?? null,
      ),
    );

    return this.repository.findOne(referral.id, user);
  }

  async findAll(
    user: User,
    queryParams?: QueryParams,
    onlyMine = false,
  ): Promise<PaginatedServiceResponse<ReferralResponseDto>> {
    const where = onlyMine ? { referrerUserId: user.id } : {};
    return this.repository.findAll(where, user, queryParams);
  }

  async findOne(id: number, user: User): Promise<ReferralResponseDto> {
    const referral = await this.repository.findOne(id, user);
    if (!referral) throw new NotFoundException('Referral not found');
    return referral;
  }

  async updateStatus(id: number, dto: UpdateReferralStatusDto, user: User): Promise<ReferralResponseDto> {
    const referral = await this.repository.findRaw(id, user.organizationId);
    if (!referral) throw new NotFoundException('Referral not found');

    const allowed = VALID_TRANSITIONS[referral.status] ?? [];
    if (!allowed.includes(dto.status)) {
      throw new BadRequestException(
        `Cannot transition from ${referral.status} to ${dto.status}`,
      );
    }

    if (dto.status === ReferralStatusEnum.COMPLETED) {
      const rewarded = await this.repository.grantReward(id, user.organizationId);
      const full = await this.repository.findOne(rewarded.id, user);

      this.eventEmitter.emit(
        'referral.reward-granted',
        new ReferralRewardGrantedEvent(
          user.organizationId,
          rewarded.id,
          referral.referrerUserId,
          full.referrer.email,
          full.referrer.name,
          referral.candidateName,
          400,
          new Date(),
        ),
      );

      return full;
    }

    await this.repository.updateStatus(id, dto.status, user.organizationId);
    return this.repository.findOne(id, user);
  }
}
