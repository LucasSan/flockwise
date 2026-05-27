import { Injectable } from '@nestjs/common';
import { Prisma, RewardProduct } from '@prisma/client';
import { PrismaService } from '@database/prisma.service';
import { User } from '@modules/users/entities/user.entity';
import { CreateRewardProductDto, UpdateRewardProductDto } from '../dto/reward-product.dto';
import { RewardProductResponseDto } from '../dto/reward-productResponse.dto';
import { PaginatedServiceResponse, QueryParams } from '@common/interfaces/reusable';

const PRODUCT_SELECT = {
  id: true,
  name: true,
  description: true,
  imageUrl: true,
  pointsCost: true,
  isActive: true,
  stock: true,
  createdAt: true,
  updatedAt: true,
} satisfies Prisma.RewardProductSelect;

@Injectable()
export class RewardProductsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateRewardProductDto, user: User): Promise<RewardProduct> {
    return this.prisma.rewardProduct.create({
      data: {
        organizationId: user.organizationId,
        name: dto.name,
        description: dto.description,
        imageUrl: dto.imageUrl,
        pointsCost: dto.pointsCost,
        isActive: dto.isActive ?? true,
        stock: dto.stock ?? null,
      },
    });
  }

  async findAll(
    where: Prisma.RewardProductWhereInput,
    user: User,
    queryParams?: QueryParams,
  ): Promise<PaginatedServiceResponse<RewardProductResponseDto>> {
    const { pagination } = queryParams ?? {};
    const baseWhere: Prisma.RewardProductWhereInput = {
      ...where,
      organizationId: user.organizationId,
    };

    const countTotal = await this.prisma.rewardProduct.count({ where: baseWhere });
    const data = await this.prisma.rewardProduct.findMany({
      take: pagination?.limit ? +pagination.limit : undefined,
      skip: pagination?.offset ? +pagination.offset : undefined,
      select: PRODUCT_SELECT,
      orderBy: { createdAt: 'desc' },
      where: baseWhere,
    });

    return { data: data as unknown as RewardProductResponseDto[], total: countTotal };
  }

  async findOne(id: number, user: User): Promise<RewardProductResponseDto | null> {
    return this.prisma.rewardProduct.findFirst({
      select: PRODUCT_SELECT,
      where: { id, organizationId: user.organizationId },
    }) as unknown as Promise<RewardProductResponseDto | null>;
  }

  async update(
    id: number,
    dto: UpdateRewardProductDto,
    user: User,
  ): Promise<RewardProduct> {
    return this.prisma.rewardProduct.update({
      where: { id, organizationId: user.organizationId },
      data: dto,
    });
  }

  async delete(id: number, user: User): Promise<void> {
    await this.prisma.rewardProduct.delete({
      where: { id, organizationId: user.organizationId },
    });
  }
}
