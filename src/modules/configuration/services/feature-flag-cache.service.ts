import { Inject, Injectable } from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';
import { PrismaService } from '@database/prisma.service';

const CACHE_TTL = 5 * 60; // 5 minutes (seconds, consistent with project cache convention)

@Injectable()
export class FeatureFlagCacheService {
  constructor(
    @Inject(CACHE_MANAGER) private readonly cache: Cache,
    private readonly prisma: PrismaService,
  ) {}

  private cacheKey(orgId: number, featureName: string): string {
    return `feature:${orgId}:${featureName}`;
  }

  async isFeatureActive(orgId: number, featureName: string): Promise<boolean> {
    const key = this.cacheKey(orgId, featureName);
    const cached = await this.cache.get<boolean>(key);
    if (cached !== undefined && cached !== null) {
      return cached;
    }

    const feature = await this.prisma.feature.findFirst({
      where: { organizationId: orgId, name: featureName },
      select: { isActive: true },
    });

    // Permissive default: if no row found, treat as active so existing routes are never broken
    const isActive = feature ? feature.isActive : true;
    await this.cache.set(key, isActive, CACHE_TTL);
    return isActive;
  }

  async invalidate(orgId: number, featureName: string): Promise<void> {
    await this.cache.del(this.cacheKey(orgId, featureName));
  }
}
