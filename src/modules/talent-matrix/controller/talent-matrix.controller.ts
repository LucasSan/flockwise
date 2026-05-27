import {
  Body,
  Controller,
  Get,
  HttpCode,
  Patch,
  ParseIntPipe,
  Query,
} from '@nestjs/common';
import { ApiResponse } from '@nestjs/swagger';
import { CurrentUser } from '@auth/decorators/current-user.decorator';
import { Permission } from '@auth/decorators/permission.decorator';
import { Features, Permissions } from '@common/constants/permissions.constants';
import { User } from '../../users/entities/user.entity';
import { TalentMatrixService } from '../services/talent-matrix.service';
import { UpdatePositionsDto } from '../dto/update-positions.dto';

@Controller('talent-matrix')
export class TalentMatrixController {
  constructor(private readonly talentMatrixService: TalentMatrixService) {}

  @Get()
  @ApiResponse({ status: 200, description: 'Get Talent Matrix employees' })
  @Permission({
    feature: Features.TalentMatrix,
    permissions: [Permissions.TalentMatrix.LIST],
  })
  async getMatrix(
    @Query('evaluationCycleId', ParseIntPipe) evaluationCycleId: number,
    @CurrentUser() user: User,
  ) {
    return this.talentMatrixService.getMatrix(user, evaluationCycleId);
  }

  @Patch('positions')
  @HttpCode(200)
  @ApiResponse({ status: 200, description: 'Save Talent Matrix positions' })
  @Permission({
    feature: Features.TalentMatrix,
    permissions: [Permissions.TalentMatrix.UPDATE],
  })
  async savePositions(
    @Body() dto: UpdatePositionsDto,
    @CurrentUser() user: User,
  ): Promise<void> {
    return this.talentMatrixService.savePositions(user, dto);
  }
}
