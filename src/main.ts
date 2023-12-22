import { NestApplication, NestFactory } from '@nestjs/core';
import { CoreAppModule } from './core-app.module';
import { ValidationPipe } from '@nestjs/common';
import 'dotenv/config';
import { ConfigService } from '@nestjs/config';
import { initializeConfigurations } from './config/configuration';
import { PrismaService } from './database/prisma.service';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

function buildDocs(app: NestApplication): void {
  const swaggerConfig = new DocumentBuilder()
    .setTitle('Talent API')
    .setDescription('Talent API')
    .setVersion('1.0')
    .build();

  const doc = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('docs', app, doc);
}

function setGlobalPipes(app: NestApplication): void {
  app.useGlobalPipes(new ValidationPipe({ transform: true }));
}

async function bootstrap() {
  process.on('exit', (code) => {
    console.log(`About to exit with code: ${code}`);
  });

  const app = await NestFactory.create<NestApplication>(CoreAppModule);

  buildDocs(app);
  setGlobalPipes(app);

  const prismaService = app.get(PrismaService);
  await prismaService.enableShutdownHooks(app);

  const configService = app.get<ConfigService>(ConfigService);
  const serviceConfig = configService.get(
    'common.serviceEndpoints.mastery.internal',
  );
  app.enableCors();
  await app.listen(serviceConfig.port, '0.0.0.0');
}

(async () => {
  await initializeConfigurations();
  await bootstrap();
})();
