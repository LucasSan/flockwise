import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  NotFoundException,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiNoContentResponse, ApiResponse } from '@nestjs/swagger';
import { CurrentUser } from '@auth/decorators/current-user.decorator';
import { Permission } from '@auth/decorators/permission.decorator';
import { Features, Permissions } from '@common/constants/permissions.constants';
import { User } from '@modules/users/entities/user.entity';
import { RewardProductsService } from '../services/reward-products.service';
import { CreateRewardProductDto, UpdateRewardProductDto } from '../dto/reward-product.dto';
import { RewardProductResponseDto } from '../dto/reward-productResponse.dto';
import { RequiresFeature } from '@common/decorators/requires-feature.decorator';
import { PaginationQuery } from '@common/decorators/paginationQuery.decorator';
import { Pagination, PaginationResponse } from '@common/helpers/pagination';
import { QueryParams } from '@common/interfaces/reusable';

@RequiresFeature('Reward Marketplace')
@Controller('reward-products')
export class RewardProductsController {
  constructor(private readonly service: RewardProductsService) {}

  @Post()
  @ApiResponse({ status: 201, type: RewardProductResponseDto })
  @Permission({ feature: Features.RewardProducts, permissions: [Permissions.RewardProducts.CREATE] })
  async create(
    @Body() body: CreateRewardProductDto,
    @CurrentUser() user: User,
  ): Promise<RewardProductResponseDto> {
    return this.service.create(body, user);
  }

  @Get()
  @ApiResponse({ status: 200, type: [RewardProductResponseDto] })
  @Permission({ feature: Features.RewardMarketplace, permissions: [Permissions.RewardProducts.LIST] })
  async findAll(
    @PaginationQuery({ limit: 50, required: false }) pagination: Pagination,
    @CurrentUser() user: User,
    @Query('onlyActive') onlyActive?: string,
  ): Promise<PaginationResponse<RewardProductResponseDto>> {
    const queryParams: QueryParams = { pagination };
    return this.service.findAll(user, queryParams, onlyActive === 'true');
  }

  @Get(':id')
  @ApiResponse({ status: 200, type: RewardProductResponseDto })
  @Permission({ feature: Features.RewardMarketplace, permissions: [Permissions.RewardProducts.LIST] })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: User,
  ): Promise<RewardProductResponseDto> {
    return this.service.findOne(id, user);
  }

  @Patch(':id')
  @ApiResponse({ status: 200, type: RewardProductResponseDto })
  @Permission({ feature: Features.RewardProducts, permissions: [Permissions.RewardProducts.UPDATE] })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateRewardProductDto,
    @CurrentUser() user: User,
  ): Promise<RewardProductResponseDto> {
    return this.service.update(id, body, user);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiNoContentResponse()
  @Permission({ feature: Features.RewardProducts, permissions: [Permissions.RewardProducts.DELETE] })
  async delete(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: User,
  ): Promise<void> {
    return this.service.delete(id, user);
  }
}
