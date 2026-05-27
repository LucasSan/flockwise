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
import { RequiresFeature } from '@common/decorators/requires-feature.decorator';
import { PaginationQuery } from '@common/decorators/paginationQuery.decorator';
import { Pagination, PaginationResponse } from '@common/helpers/pagination';
import { QueryParams } from '@common/interfaces/reusable';
import { User } from '@modules/users/entities/user.entity';
import { ReferralsService } from '../services/referrals.service';
import { CreateReferralDto, UpdateReferralStatusDto } from '../dto/referral.dto';
import { ReferralResponseDto } from '../dto/referralResponse.dto';

@RequiresFeature('Referrals')
@Controller('referrals')
export class ReferralsController {
  constructor(private readonly service: ReferralsService) {}

  @Post()
  @ApiResponse({ status: 201, type: ReferralResponseDto })
  @Permission({ feature: Features.Referrals, permissions: [Permissions.Referrals.CREATE] })
  async create(
    @Body() body: CreateReferralDto,
    @CurrentUser() user: User,
  ): Promise<ReferralResponseDto> {
    return this.service.create(body, user);
  }

  @Get()
  @ApiResponse({ status: 200, type: [ReferralResponseDto] })
  @Permission({ feature: Features.Referrals, permissions: [Permissions.Referrals.LIST] })
  async findAll(
    @PaginationQuery({ limit: 20, required: false }) pagination: Pagination,
    @CurrentUser() user: User,
    @Query('mine') mine?: string,
  ): Promise<PaginationResponse<ReferralResponseDto>> {
    const queryParams: QueryParams = { pagination };
    const isAdmin = ['god', 'admin'].includes(user.perfilName?.toLowerCase() ?? '');
    return this.service.findAll(user, queryParams, mine === 'true' || !isAdmin);
  }

  @Get(':id')
  @ApiResponse({ status: 200, type: ReferralResponseDto })
  @Permission({ feature: Features.Referrals, permissions: [Permissions.Referrals.LIST] })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: User,
  ): Promise<ReferralResponseDto> {
    return this.service.findOne(id, user);
  }

  @Patch(':id/status')
  @ApiResponse({ status: 200, type: ReferralResponseDto })
  @Permission({ feature: Features.Referrals, permissions: [Permissions.Referrals.UPDATE] })
  async updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateReferralStatusDto,
    @CurrentUser() user: User,
  ): Promise<ReferralResponseDto> {
    return this.service.updateStatus(id, body, user);
  }
}
