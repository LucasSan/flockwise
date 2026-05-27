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
import { GlobalExceptionFilter } from './common/filters/global-exception.filter';
import { RequestIdInterceptor } from './common/interceptors/request-id.interceptor';

function buildDocs(app: NestFastifyApplication): void {
  const swaggerConfig = new DocumentBuilder()
    .setTitle('Talent API')
    .setDescription('Talent API')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const doc = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('docs', app, doc);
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

  app.useGlobalPipes(new ValidationPipe({ transform: true, whitelist: true }));
  app.useGlobalFilters(new GlobalExceptionFilter());
  app.useGlobalInterceptors(new RequestIdInterceptor());

  const prismaService = app.get(PrismaService);
  await prismaService.enableShutdownHooks(app);

  const allowedOrigins = process.env.ALLOWED_ORIGINS
    ? process.env.ALLOWED_ORIGINS.split(',').map((o) => o.trim())
    : true;

  app.enableCors({
    origin: allowedOrigins,
    methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE', 'OPTIONS'],
    credentials: true,
  });

  useContainer(app.select(CoreAppModule), { fallbackOnErrors: true });

  await app.listen(process.env.PORT ?? '3000', process.env.HOST ?? '0.0.0.0');
}

(async () => {
  await bootstrap();
})();
