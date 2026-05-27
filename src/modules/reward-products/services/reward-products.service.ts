import { Injectable, NotFoundException } from '@nestjs/common';
import { RewardProduct } from '@prisma/client';
import { User } from '@modules/users/entities/user.entity';
import { CreateRewardProductDto, UpdateRewardProductDto } from '../dto/reward-product.dto';
import { RewardProductResponseDto } from '../dto/reward-productResponse.dto';
import { RewardProductsRepository } from '../repository/reward-products.repository';
import { PaginatedServiceResponse, QueryParams } from '@common/interfaces/reusable';

@Injectable()
export class RewardProductsService {
  constructor(private readonly repository: RewardProductsRepository) {}

  async create(dto: CreateRewardProductDto, user: User): Promise<RewardProductResponseDto> {
    const product = await this.repository.create(dto, user);
    return this.repository.findOne(product.id, user);
  }

  async findAll(
    user: User,
    queryParams?: QueryParams,
    onlyActive = false,
  ): Promise<PaginatedServiceResponse<RewardProductResponseDto>> {
    const where = onlyActive ? { isActive: true } : {};
    return this.repository.findAll(where, user, queryParams);
  }

  async findOne(id: number, user: User): Promise<RewardProductResponseDto> {
    const product = await this.repository.findOne(id, user);
    if (!product) throw new NotFoundException('Reward product not found');
    return product;
  }

  async update(
    id: number,
    dto: UpdateRewardProductDto,
    user: User,
  ): Promise<RewardProductResponseDto> {
    await this.findOne(id, user);
    await this.repository.update(id, dto, user);
    return this.repository.findOne(id, user);
  }

  async delete(id: number, user: User): Promise<void> {
    await this.findOne(id, user);
    await this.repository.delete(id, user);
  }
}
