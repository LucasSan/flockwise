import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma, RedemptionStatusEnum, RewardRedemption } from '@prisma/client';
import { PrismaService } from '@database/prisma.service';
import { User } from '@modules/users/entities/user.entity';
import { CreateRedemptionDto } from '../dto/reward-redemption.dto';
import { RewardRedemptionResponseDto } from '../dto/reward-redemptionResponse.dto';
import { PaginatedServiceResponse, QueryParams } from '@common/interfaces/reusable';

const REDEMPTION_SELECT = {
  id: true,
  pointsUsed: true,
  status: true,
  deliveryInfo: true,
  createdAt: true,
  updatedAt: true,
  user: { select: { id: true, name: true, email: true } },
  product: { select: { id: true, name: true, imageUrl: true, pointsCost: true } },
} satisfies Prisma.RewardRedemptionSelect;

@Injectable()
export class RewardRedemptionsRepository {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Atomic redemption: validates balance + stock, deducts points, decrements
   * stock, and creates the redemption record — all within a single transaction.
   */
  async redeem(dto: CreateRedemptionDto, user: User): Promise<RewardRedemption> {
    return this.prisma.$transaction(async (tx) => {
      // 1. Fetch and validate product
      const product = await tx.rewardProduct.findFirst({
        where: { id: dto.productId, organizationId: user.organizationId, isActive: true },
      });
      if (!product) throw new NotFoundException('Reward product not found or inactive');

      // 2. Validate stock (null = unlimited)
      if (product.stock !== null && product.stock <= 0) {
        throw new BadRequestException('This product is out of stock');
      }

      // 3. Read current balance (0 if no record yet)
      const userPoints = await tx.userPoints.findFirst({
        where: { userId: user.id, organizationId: user.organizationId },
      });
      const balance = userPoints?.balance ?? 0;

      if (balance < product.pointsCost) {
        throw new BadRequestException(
          `Insufficient points. You have ${balance} pts, this product costs ${product.pointsCost} pts.`,
        );
      }

      // 4. Atomic deduction — WHERE guard prevents race conditions
      const deducted = await tx.userPoints.updateMany({
        where: {
          userId: user.id,
          organizationId: user.organizationId,
          balance: { gte: product.pointsCost },
        },
        data: { balance: { decrement: product.pointsCost } },
      });

      if (deducted.count === 0) {
        throw new BadRequestException('Insufficient points balance');
      }

      // 5. Decrement stock if limited
      if (product.stock !== null) {
        await tx.rewardProduct.update({
          where: { id: product.id },
          data: { stock: { decrement: 1 } },
        });
      }

      // 6. Create redemption record
      return tx.rewardRedemption.create({
        data: {
          organizationId: user.organizationId,
          userId: user.id,
          productId: product.id,
          pointsUsed: product.pointsCost,
          deliveryInfo: dto.deliveryInfo,
        },
      });
    });
  }

  async findAll(
    where: Prisma.RewardRedemptionWhereInput,
    user: User,
    queryParams?: QueryParams,
  ): Promise<PaginatedServiceResponse<RewardRedemptionResponseDto>> {
    const { pagination } = queryParams ?? {};
    const baseWhere: Prisma.RewardRedemptionWhereInput = {
      ...where,
      organizationId: user.organizationId,
    };

    const countTotal = await this.prisma.rewardRedemption.count({ where: baseWhere });
    const data = await this.prisma.rewardRedemption.findMany({
      take: pagination?.limit ? +pagination.limit : undefined,
      skip: pagination?.offset ? +pagination.offset : undefined,
      select: REDEMPTION_SELECT,
      orderBy: { createdAt: 'desc' },
      where: baseWhere,
    });

    return { data: data as unknown as RewardRedemptionResponseDto[], total: countTotal };
  }

  async findOne(id: number, user: User): Promise<RewardRedemptionResponseDto | null> {
    return this.prisma.rewardRedemption.findFirst({
      select: REDEMPTION_SELECT,
      where: { id, organizationId: user.organizationId },
    }) as unknown as Promise<RewardRedemptionResponseDto | null>;
  }

  async updateStatus(
    id: number,
    status: RedemptionStatusEnum,
    user: User,
  ): Promise<RewardRedemption> {
    return this.prisma.rewardRedemption.update({
      where: { id, organizationId: user.organizationId },
      data: { status },
    });
  }
}
