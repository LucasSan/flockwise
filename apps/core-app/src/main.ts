import { NestFactory } from '@nestjs/core';
import { CoreAppModule } from './core-app.module';
import * as dotenv from 'dotenv';

async function bootstrap() {
  dotenv.config();
  const app = await NestFactory.create(CoreAppModule);
  app.enableCors();
  await app.listen(3000);
}
bootstrap();
