import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SwaggerModule } from '@nestjs/swagger';
import { generateSwaggerDocument } from './configs/swagger.config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
    }),
  );

  SwaggerModule.setup('docs', app, generateSwaggerDocument(app));

  Logger.log('API documentation available at /docs', 'Bootstrap');

  const port = configService.get<number>('PORT') ?? 3000;
  await app.listen(port, () => Logger.log(`Server running on port: ${port}`, 'Bootstrap'));
}
bootstrap();
