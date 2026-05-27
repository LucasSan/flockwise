import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { REQUIRES_FEATURE_KEY } from '@common/decorators/requires-feature.decorator';
import { FeatureFlagCacheService } from '@modules/configuration/services/feature-flag-cache.service';

@Injectable()
export class FeatureFlagGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly featureFlagCache: FeatureFlagCacheService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const requiredFeatures = this.reflector.getAllAndOverride<string[]>(
      REQUIRES_FEATURE_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!requiredFeatures?.length) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user;

    // god and admin profiles bypass feature flag checks
    const perfilName = user?.perfilName?.toLowerCase();
    if (perfilName === 'god' || perfilName === 'admin') {
      return true;
    }

    if (!user?.organizationId) {
      return true;
    }

    const checks = await Promise.all(
      requiredFeatures.map((f) =>
        this.featureFlagCache.isFeatureActive(user.organizationId, f),
      ),
    );

    if (checks.some((active) => !active)) {
      throw new ForbiddenException('Feature not available for your organization');
    }

    return true;
  }
}
