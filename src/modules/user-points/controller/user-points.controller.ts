import { Body, Controller, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { ApiResponse } from '@nestjs/swagger';
import { CurrentUser } from '@auth/decorators/current-user.decorator';
import { Permission } from '@auth/decorators/permission.decorator';
import { Features, Permissions } from '@common/constants/permissions.constants';
import { User } from '@modules/users/entities/user.entity';
import { UserPointsService } from '../services/user-points.service';
import { AdjustPointsDto } from '../dto/user-points.dto';
import { MyPointsResponseDto, UserPointsResponseDto } from '../dto/user-pointsResponse.dto';
import { RequiresFeature } from '@common/decorators/requires-feature.decorator';
import { PaginatedServiceResponse } from '@common/interfaces/reusable';

@RequiresFeature('User Points')
@Controller('user-points')
export class UserPointsController {
  constructor(private readonly service: UserPointsService) {}

  @Get('me')
  @ApiResponse({ status: 200, type: MyPointsResponseDto })
  @Permission({ feature: Features.RewardMarketplace, permissions: [Permissions.RewardProducts.LIST] })
  async getMyBalance(@CurrentUser() user: User): Promise<MyPointsResponseDto> {
    return this.service.getMyBalance(user);
  }

  @Get()
  @ApiResponse({ status: 200, type: [UserPointsResponseDto] })
  @Permission({ feature: Features.UserPoints, permissions: [Permissions.UserPoints.LIST] })
  async findAll(
    @CurrentUser() user: User,
  ): Promise<PaginatedServiceResponse<UserPointsResponseDto>> {
    return this.service.findAll(user);
  }

  @Post(':userId')
  @ApiResponse({ status: 200, type: UserPointsResponseDto })
  @Permission({ feature: Features.UserPoints, permissions: [Permissions.UserPoints.UPDATE] })
  async adjust(
    @Param('userId', ParseIntPipe) userId: number,
    @Body() body: AdjustPointsDto,
    @CurrentUser() user: User,
  ): Promise<UserPointsResponseDto> {
    return this.service.adjust(userId, body, user);
  }
}
