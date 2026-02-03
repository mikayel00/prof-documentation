import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { apiReference } from '@scalar/nestjs-api-reference';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  processSwagger(app);

  await app.listen(process.env.PORT ?? 3000);
}

function processSwagger(app: INestApplication): void {
  const config = new DocumentBuilder()
    .setTitle('Backend API Documentation')
    .build();

  const document = SwaggerModule.createDocument(app, config);

  app.use(
    '/api/docs',
    apiReference({
      content: document,
    }),
  );
}
bootstrap();
