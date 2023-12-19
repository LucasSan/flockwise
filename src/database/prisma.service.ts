import {
  INestApplication,
  Injectable,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Prisma, PrismaClient } from '@prisma/client';
import { Database } from '../config/interface/applicationConfiguration.interface';
import { extractLogLevel } from './prisma.helper';

@Injectable()
export class PrismaService
  extends PrismaClient<Prisma.PrismaClientOptions, 'query'>
  implements OnModuleInit, OnModuleDestroy
{
  private isConnected = false;

  constructor(private readonly configService: ConfigService) {
    const log = extractLogLevel();
    const database = configService.get('database') as Database;

    const safeUser = encodeURIComponent(database.user);
    const safePassword = encodeURIComponent(database.password);
    const url = `${database.provider}://${safeUser}:${safePassword}@${database.host}:${database.port}/${database.database}`;

    /**
     * Construct database url from configService values
     */
    super({
      datasources: {
        db: { url },
      },
      log,
    });
  }

  get connected(): boolean {
    return this.isConnected !== null && this.isConnected !== undefined;
  }

  async onModuleInit(): Promise<void> {
    await this.$connect();
    this.isConnected = true;
  }

  async onModuleDestroy(): Promise<void> {
    await this.$disconnect();
    this.isConnected = false;
  }

  async enableShutdownHooks(app: INestApplication): Promise<void> {
    // this.$on('', async () => {
    //   await app.close();
    // });
  }
}
