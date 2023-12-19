import { NestFactory } from '@nestjs/core';
import { CoreAppModule } from './core-app.module';
import { ValidationPipe } from '@nestjs/common';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';
import 'dotenv/config';
import { ConfigService } from '@nestjs/config';
import { initializeConfigurations } from './config/configuration';
import { PrismaService } from './database/prisma.service';

function setGlobalPipes(app: NestFastifyApplication): void {
  app.useGlobalPipes(new ValidationPipe({ transform: true }));
}

async function bootstrap() {
  process.on('exit', (code) => {
    console.log(`About to exit with code: ${code}`);
  });

  const app = await NestFactory.create<NestFastifyApplication>(
    CoreAppModule,
    new FastifyAdapter(),
  );

  setGlobalPipes(app);

  const prismaService = app.get(PrismaService);
  await prismaService.enableShutdownHooks(app);

  const configService = app.get<ConfigService>(ConfigService);
  const serviceConfig = configService.get(
    'common.serviceEndpoints.mastery.internal',
  );
  await app.listen(serviceConfig.port, '0.0.0.0');
}

(async () => {
  await initializeConfigurations();
  await bootstrap();
})();
