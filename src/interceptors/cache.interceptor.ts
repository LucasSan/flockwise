import {
  CallHandler,
  ExecutionContext,
  Inject,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable, of, tap } from 'rxjs';
import {
  CACHE_INVALIDATE_KEY,
  CACHE_INVALIDATE_USER_KEY,
  CACHE_KEY,
  CACHE_TTL_KEY,
  CACHE_USER_KEY,
} from '@common/decorators/cache.decorator';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';

@Injectable()
export class CacheInterceptor implements NestInterceptor {
  private readonly DEFAULT_CACHE_TTL = 60 * 60;
  private readonly CACHE_NAMESPACE = 'talent';

  constructor(
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
    private readonly reflector: Reflector,
  ) {}

  private generateCacheKey(
    prefix: string | undefined,
    userPrefix: string | undefined,
    userId: number | undefined,
    queryParams: string,
  ): string | null {
    if (!prefix && !userPrefix) return null;

    const baseKey = `${this.CACHE_NAMESPACE}:`;
    const queryString = queryParams || 'default';
    if (prefix) {
      return `${baseKey}${prefix}:${queryString}`;
    }

    return `${baseKey}${userPrefix}:${userId}:${queryString}`;
  }

  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const prefix = this.reflector.get<string | undefined>(
      CACHE_KEY,
      context.getHandler(),
    );

    const userPrefix = this.reflector.get<string | undefined>(
      CACHE_USER_KEY,
      context.getHandler(),
    );

    const invalidatePrefixes =
      this.reflector.get<string[] | undefined>(
        CACHE_INVALIDATE_KEY,
        context.getHandler(),
      ) ?? [];
    const invalidateUserPrefixes = this.reflector.get<
      | {
          prefixes: string[];
          userIdSelector?: (req: any) => number | number[];
        }
      | undefined
    >(CACHE_INVALIDATE_USER_KEY, context.getHandler()) ?? {
      prefixes: [],
      userIdSelector: undefined,
    };

    if (
      !prefix &&
      !userPrefix &&
      invalidatePrefixes.length === 0 &&
      invalidateUserPrefixes.prefixes.length === 0
    ) {
      return next.handle();
    }

    const ttl =
      this.reflector.get<number | undefined>(
        CACHE_TTL_KEY,
        context.getHandler(),
      ) ?? this.DEFAULT_CACHE_TTL;

    const httpContext = context.switchToHttp();
    const request = httpContext.getRequest();

    const queryParams = Object.entries(request.query)
      .map(([key, value]) => `${key}-${value || ''}`)
      .join('|');
    const userId = request.user?.id as number;

    const cacheKey = this.generateCacheKey(
      prefix,
      userPrefix,
      userId,
      queryParams,
    );

    try {
      if (invalidatePrefixes.length > 0) {
        const store = (this.cacheManager as any).stores as any;
        const allKeys: string[] =
          typeof store.keys === 'function' ? await store.keys() : [];

        for (const invalidatePrefix of invalidatePrefixes) {
          const fullPrefix = `${this.CACHE_NAMESPACE}:${invalidatePrefix}`;
          const keysToDelete = allKeys.filter((k) => k.startsWith(fullPrefix));

          if (keysToDelete.length > 0) {
            await Promise.all(keysToDelete.map((k) => this.cacheManager.del(k)));
            console.log(
              `invalidatePrefix ${invalidatePrefix}: deleted ${keysToDelete.length} key(s)`,
            );
          }
        }
      }

      if (invalidateUserPrefixes.prefixes.length > 0) {
        let userIds: number[] = [];

        if (invalidateUserPrefixes.userIdSelector) {
          const selectedIds = invalidateUserPrefixes.userIdSelector(request);

          if (Array.isArray(selectedIds)) {
            userIds = selectedIds;
          } else {
            userIds = [selectedIds];
          }
        } else {
          userIds = [userId];
        }

        for (const userId of userIds) {
          for (const invalidateUserPrefix of invalidateUserPrefixes.prefixes) {
            const userSpecificPrefix = `${invalidateUserPrefix}:${userId}`;
            const count = this.cacheManager.del(
              `${this.CACHE_NAMESPACE}:${userSpecificPrefix}`,
            );
            if (count) {
              console.log(
                `invalidateUserPrefix ${userSpecificPrefix} count ${count} deleted`,
              );
            }
          }
        }
      }

      if (cacheKey) {
        const cachedRawData = await this.cacheManager.get(cacheKey);
        if (cachedRawData) {
          const cachedData = JSON.parse(cachedRawData as string);
          console.log(`Cache hit: ${cacheKey}`);
          return of(cachedData);
        }

        console.log(`Cache miss: ${cacheKey}`);
      }

      return next.handle().pipe(
        tap(async (data) => {
          if (data && cacheKey) {
            await this.cacheManager.set(cacheKey, JSON.stringify(data), ttl);
          }
        }),
      );
    } catch (error) {
      console.log(`Cache error: ${error.message}`, error);
      return next.handle();
    }
  }
}
