import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma, Referral, ReferralStatusEnum } from '@prisma/client';
import { PrismaService } from '@database/prisma.service';
import { User } from '@modules/users/entities/user.entity';
import { CreateReferralDto } from '../dto/referral.dto';
import { ReferralResponseDto } from '../dto/referralResponse.dto';
import { PaginatedServiceResponse, QueryParams } from '@common/interfaces/reusable';

const REFERRAL_SELECT = {
  id: true,
  candidateName: true,
  candidateEmail: true,
  jobTitle: true,
  status: true,
  pointsAwarded: true,
  cvUrl: true,
  createdAt: true,
  updatedAt: true,
  referrer: { select: { id: true, name: true, email: true } },
  candidate: { select: { id: true, name: true, email: true } },
  rewards: { select: { id: true, points: true, rewardedAt: true } },
} satisfies Prisma.ReferralSelect;

const REWARD_POINTS = 400;

@Injectable()
export class ReferralsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateReferralDto, user: User): Promise<Referral> {
    const existing = await this.prisma.referral.findFirst({
      where: {
        candidateEmail: dto.candidateEmail,
        jobTitle: dto.jobTitle,
        organizationId: user.organizationId,
      },
    });
    if (existing) {
      throw new ConflictException('A referral for this candidate and position already exists');
    }

    return this.prisma.referral.create({
      data: {
        organizationId: user.organizationId,
        referrerUserId: user.id,
        candidateName: dto.candidateName,
        candidateEmail: dto.candidateEmail,
        jobTitle: dto.jobTitle,
        cvUrl: dto.cvUrl,
      },
    });
  }

  async findAll(
    where: Prisma.ReferralWhereInput,
    user: User,
    queryParams?: QueryParams,
  ): Promise<PaginatedServiceResponse<ReferralResponseDto>> {
    const { pagination } = queryParams ?? {};
    const baseWhere: Prisma.ReferralWhereInput = { ...where, organizationId: user.organizationId };
    const [data, total] = await Promise.all([
      this.prisma.referral.findMany({
        take: pagination?.limit ? +pagination.limit : undefined,
        skip: pagination?.offset ? +pagination.offset : undefined,
        select: REFERRAL_SELECT,
        where: baseWhere,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.referral.count({ where: baseWhere }),
    ]);
    return { data: data as unknown as ReferralResponseDto[], total };
  }

  async findOne(id: number, user: User): Promise<ReferralResponseDto | null> {
    return this.prisma.referral.findFirst({
      select: REFERRAL_SELECT,
      where: { id, organizationId: user.organizationId },
    }) as unknown as Promise<ReferralResponseDto | null>;
  }

  async findByCandidateId(candidateId: number, organizationId: number): Promise<Referral | null> {
    return this.prisma.referral.findFirst({
      where: { candidateId, organizationId },
    });
  }

  async linkCandidate(referralId: number, candidateId: number, organizationId: number): Promise<void> {
    await this.prisma.referral.update({
      where: { id: referralId, organizationId },
      data: { candidateId, status: ReferralStatusEnum.IN_PROCESS },
    });
  }

  async updateStatus(id: number, status: ReferralStatusEnum, organizationId: number): Promise<Referral> {
    return this.prisma.referral.update({
      where: { id, organizationId },
      data: { status },
    });
  }

  async markHired(referralId: number, organizationId: number): Promise<void> {
    await this.prisma.referral.updateMany({
      where: {
        id: referralId,
        organizationId,
        status: { notIn: [ReferralStatusEnum.REWARDED] },
      },
      data: { status: ReferralStatusEnum.HIRED },
    });
  }

  async grantReward(referralId: number, organizationId: number): Promise<Referral> {
    return this.prisma.$transaction(async (tx) => {
      const referral = await tx.referral.findFirst({
        where: { id: referralId, organizationId },
      });
      if (!referral) throw new NotFoundException('Referral not found');
      if (referral.status === ReferralStatusEnum.REWARDED) return referral;
      if (referral.pointsAwarded > 0) return referral;

      await tx.referralReward.create({
        data: { referralId, points: REWARD_POINTS },
      });

      const updated = await tx.referral.update({
        where: { id: referralId },
        data: { status: ReferralStatusEnum.REWARDED, pointsAwarded: REWARD_POINTS },
      });

      const current = await tx.userPoints.findFirst({
        where: { userId: referral.referrerUserId, organizationId },
      });
      const newBalance = (current?.balance ?? 0) + REWARD_POINTS;
      await tx.userPoints.upsert({
        where: { userId_organizationId: { userId: referral.referrerUserId, organizationId } },
        create: { userId: referral.referrerUserId, organizationId, balance: newBalance },
        update: { balance: newBalance },
      });

      return updated;
    });
  }

  async findRaw(id: number, organizationId: number): Promise<Referral | null> {
    return this.prisma.referral.findFirst({ where: { id, organizationId } });
  }
}
