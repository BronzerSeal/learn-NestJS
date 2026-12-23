import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';
import { ResponseInterceptor } from './common/interceptors/response.interceptor.js';
import { AllExceptionFilter } from './common/filters/all-exception.filter.js';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe());
  app.useGlobalInterceptors(new ResponseInterceptor());
  app.useGlobalFilters(new AllExceptionFilter());

  const config = new DocumentBuilder()
    .setTitle('Nest Course API')
    .setDescription('Nest Course API description')
    .setVersion('1.0')
    .setContact(
      'BronzerSeal',
      'https://github.com/BronzerSeal/learn-NestJS',
      'contact@nestcourse.com',
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('/docs', app, document);

  // app.setGlobalPrefix('api');

  await app.listen(3000);
}
await bootstrap();
