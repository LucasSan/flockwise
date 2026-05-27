import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
} from '@nestjs/common';
import { ApiResponse } from '@nestjs/swagger';
import { CurrentUser } from '@auth/decorators/current-user.decorator';
import { User } from '@modules/users/entities/user.entity';
import { ConfigurationService } from '../services/configuration.service';
import { FeatureConfigDto, OrgConfigDto, ToggleFeatureDto } from '../dto/configuration.dto';
import { OrgWithFeatures } from '../repository/configuration.repository';

@Controller('configuration')
export class ConfigurationController {
  constructor(private readonly service: ConfigurationService) {}

  @Get('organizations')
  @ApiResponse({ status: 200, type: [OrgConfigDto] })
  async findAllOrganizations(@CurrentUser() user: User): Promise<OrgWithFeatures[]> {
    return this.service.findAllOrganizations(user);
  }

  @Get('organizations/:orgId/features')
  @ApiResponse({ status: 200, type: [FeatureConfigDto] })
  async findOrgFeatures(
    @Param('orgId', ParseIntPipe) orgId: number,
    @CurrentUser() user: User,
  ): Promise<FeatureConfigDto[]> {
    return this.service.findOrgFeatures(orgId, user);
  }

  @Patch('organizations/:orgId/features/:featureId')
  @ApiResponse({ status: 200, type: [FeatureConfigDto] })
  async toggleFeature(
    @Param('orgId', ParseIntPipe) orgId: number,
    @Param('featureId', ParseIntPipe) featureId: number,
    @Body() body: ToggleFeatureDto,
    @CurrentUser() user: User,
  ): Promise<FeatureConfigDto[]> {
    return this.service.toggleFeature(orgId, featureId, body.isActive, user);
  }
}
