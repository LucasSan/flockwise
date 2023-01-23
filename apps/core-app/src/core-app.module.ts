import { Module } from '@nestjs/common';
import { CoreAppController } from './core-app.controller';
import { CoreAppService } from './core-app.service';
import { OrganizationModule } from './organization/organization.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [OrganizationModule, UsersModule],
  controllers: [CoreAppController],
  providers: [CoreAppService],
})
export class CoreAppModule {}
