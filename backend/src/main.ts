import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import * as express from 'express';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
    app.use('/uploads', express.static(join(__dirname, '..', 'uploads')));

  // ✅ Autoriser les requêtes venant du front (port 5173 si Vite/React)
  app.enableCors({
    origin: 'http://localhost:5173',
    credentials: true, // facultatif si tu gères des cookies/sessions
  });
  // Configuration Swagger
  const config = new DocumentBuilder()
    .setTitle('API Authentification')
    .setDescription('Documentation de l’API')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(3000);
}

bootstrap();
