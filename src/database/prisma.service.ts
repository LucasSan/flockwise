import {
  INestApplication,
  Injectable,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Prisma, PrismaClient } from '@prisma/client';
import { extractLogLevel } from './prisma.helper';

@Injectable()
export class PrismaService
  extends PrismaClient<Prisma.PrismaClientOptions, 'query'>
  implements OnModuleInit, OnModuleDestroy
{
  private isConnected = false;

  constructor(private readonly configService: ConfigService) {
    const log = extractLogLevel();
    const safeUser = encodeURIComponent(process.env.MYSQL_USER);
    const safePassword = encodeURIComponent(process.env.MYSQL_PASSWORD);
    const url = `${process.env.DATABASE_PROVIDER}://${safeUser}:${safePassword}@${process.env.MYSQL_HOST}:${process.env.MYSQL_PORT}/${process.env.MYSQL_DATABASE}`;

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
