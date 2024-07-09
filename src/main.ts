import { NestFactory } from '@nestjs/core';
import { CoreAppModule } from './core-app.module';
import { ValidationPipe } from '@nestjs/common';
import 'dotenv/config';
import { PrismaService } from './database/prisma.service';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { useContainer } from 'class-validator';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';

function buildDocs(app: NestFastifyApplication): void {
  const swaggerConfig = new DocumentBuilder()
    .setTitle('Talent API')
    .setDescription('Talent API')
    .setVersion('1.0')
    .build();

  const doc = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('docs', app, doc);
}

function setGlobalPipes(app: NestFastifyApplication): void {
  app.useGlobalPipes(new ValidationPipe({ transform: true }));
}

async function bootstrap() {
  process.on('exit', (code) => {
    console.log(`About to exit - code: ${code}`);
  });

  const app = await NestFactory.create<NestFastifyApplication>(
    CoreAppModule,
    new FastifyAdapter({ logger: true }),
  );

  buildDocs(app);
  setGlobalPipes(app);

  const prismaService = app.get(PrismaService);
  await prismaService.enableShutdownHooks(app);

  app.enableCors();
  useContainer(app.select(CoreAppModule), { fallbackOnErrors: true });

  // await app.listen(process.env.PORT || '0.0.0.0', process.env.HOST);
  await app.listen(process.env.PORT || '3000', process.env.HOST);
}

(async () => {
  await bootstrap();
})();
