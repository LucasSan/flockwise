import { Module } from '@nestjs/common';
import { AdminBootstrapService } from './admin-bootstrap.service';
import { PrismaModule } from '@database/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [AdminBootstrapService],
})
export class BootstrapModule {}
