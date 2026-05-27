import { Module } from '@nestjs/common';
import { ConfigurationController } from './controller/configuration.controller';
import { ConfigurationService } from './services/configuration.service';
import { ConfigurationRepository } from './repository/configuration.repository';
import { FeatureFlagCacheService } from './services/feature-flag-cache.service';

@Module({
  controllers: [ConfigurationController],
  providers: [ConfigurationService, ConfigurationRepository, FeatureFlagCacheService],
  exports: [FeatureFlagCacheService],
})
export class ConfigurationModule {}
