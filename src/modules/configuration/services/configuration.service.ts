import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { ConfigurationRepository, OrgWithFeatures } from '../repository/configuration.repository';
import { FeatureFlagCacheService } from './feature-flag-cache.service';
import { FeatureConfigDto } from '../dto/configuration.dto';
import {
  FEATURE_DEPENDENTS,
  FEATURE_PREREQUISITES,
} from '@common/constants/feature-dependencies.constants';
import { User } from '@modules/users/entities/user.entity';

@Injectable()
export class ConfigurationService {
  constructor(
    private readonly repo: ConfigurationRepository,
    private readonly cache: FeatureFlagCacheService,
  ) {}

  private requireGodOrAdmin(user: User): void {
    const perfilName = user.perfilName?.toLowerCase();
    if (perfilName !== 'god' && perfilName !== 'admin') {
      throw new ForbiddenException('Only admins can access configuration');
    }
  }

  async findAllOrganizations(user: User): Promise<OrgWithFeatures[]> {
    this.requireGodOrAdmin(user);
    return this.repo.findAllOrganizations();
  }

  async findOrgFeatures(orgId: number, user: User): Promise<FeatureConfigDto[]> {
    this.requireGodOrAdmin(user);
    return this.repo.findOrgFeatures(orgId);
  }

  async toggleFeature(
    orgId: number,
    featureId: number,
    isActive: boolean,
    user: User,
  ): Promise<FeatureConfigDto[]> {
    this.requireGodOrAdmin(user);

    const updated = await this.repo.updateFeature(featureId, orgId, isActive);
    if (!updated) {
      throw new NotFoundException('Feature not found for this organization');
    }

    await this.cache.invalidate(orgId, updated.name);

    // Cascade: disable dependents / enable prerequisites
    const cascadeNames = isActive
      ? (FEATURE_PREREQUISITES[updated.name] ?? [])
      : (FEATURE_DEPENDENTS[updated.name] ?? []);

    if (cascadeNames.length) {
      await this.repo.updateManyFeaturesByName(orgId, cascadeNames, isActive);
      for (const name of cascadeNames) {
        await this.cache.invalidate(orgId, name);
      }
    }

    return this.repo.findOrgFeatures(orgId);
  }
}
