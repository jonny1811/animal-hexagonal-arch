import { INestApplication } from '@nestjs/common';
import {
  DocumentBuilder,
  SwaggerDocumentOptions,
  SwaggerModule,
} from '@nestjs/swagger';

const swaggerOptions: SwaggerDocumentOptions = {
  operationIdFactory: (_: string, methodKey: string) => methodKey,
};

const swaggerConfig = new DocumentBuilder()
  .setTitle('API CRUD de Animales')
  .setDescription(
    'API para la gestion y manejo de animales',
  )
  .setVersion('1.0')
  .addServer('/')
  .build();

/**
 * Generate Swagger document for the application.
 * @param app - The NestJS application.
 * @returns The generated Swagger document.
 */
export const generateSwaggerDocument = (app: INestApplication) => {
  return SwaggerModule.createDocument(app, swaggerConfig, swaggerOptions);
};