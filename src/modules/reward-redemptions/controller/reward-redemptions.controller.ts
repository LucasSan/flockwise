import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiResponse } from '@nestjs/swagger';
import { CurrentUser } from '@auth/decorators/current-user.decorator';
import { Permission } from '@auth/decorators/permission.decorator';
import { Features, Permissions } from '@common/constants/permissions.constants';
import { User } from '@modules/users/entities/user.entity';
import { RewardRedemptionsService } from '../services/reward-redemptions.service';
import { CreateRedemptionDto, UpdateRedemptionStatusDto } from '../dto/reward-redemption.dto';
import { RewardRedemptionResponseDto } from '../dto/reward-redemptionResponse.dto';
import { RequiresFeature } from '@common/decorators/requires-feature.decorator';
import { PaginationQuery } from '@common/decorators/paginationQuery.decorator';
import { Pagination, PaginationResponse } from '@common/helpers/pagination';
import { QueryParams } from '@common/interfaces/reusable';

@RequiresFeature('Reward Redemptions')
@Controller('reward-redemptions')
export class RewardRedemptionsController {
  constructor(private readonly service: RewardRedemptionsService) {}

  @Post()
  @ApiResponse({ status: 201, type: RewardRedemptionResponseDto })
  @Permission({ feature: Features.RewardMarketplace, permissions: [Permissions.RewardRedemptions.CREATE] })
  async redeem(
    @Body() body: CreateRedemptionDto,
    @CurrentUser() user: User,
  ): Promise<RewardRedemptionResponseDto> {
    return this.service.redeem(body, user);
  }

  @Get()
  @ApiResponse({ status: 200, type: [RewardRedemptionResponseDto] })
  @Permission({ feature: Features.RewardRedemptions, permissions: [Permissions.RewardRedemptions.LIST] })
  async findAll(
    @PaginationQuery({ limit: 20, required: false }) pagination: Pagination,
    @CurrentUser() user: User,
    @Query('mine') mine?: string,
  ): Promise<PaginationResponse<RewardRedemptionResponseDto>> {
    const queryParams: QueryParams = { pagination };
    return this.service.findAll(user, queryParams, mine === 'true');
  }

  @Get(':id')
  @ApiResponse({ status: 200, type: RewardRedemptionResponseDto })
  @Permission({ feature: Features.RewardRedemptions, permissions: [Permissions.RewardRedemptions.LIST] })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: User,
  ): Promise<RewardRedemptionResponseDto> {
    return this.service.findOne(id, user);
  }

  @Patch(':id/status')
  @ApiResponse({ status: 200, type: RewardRedemptionResponseDto })
  @Permission({ feature: Features.RewardRedemptions, permissions: [Permissions.RewardRedemptions.UPDATE] })
  async updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateRedemptionStatusDto,
    @CurrentUser() user: User,
  ): Promise<RewardRedemptionResponseDto> {
    return this.service.updateStatus(id, body, user);
  }
}
