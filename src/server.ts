import { join } from 'path';
import { ValidationPipe, VersioningType } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { AllExceptionsFilter } from './infrastructure/filters';

async function bootstrap() {
  const fAdapt = new FastifyAdapter({ bodyLimit: 10485760, logger: false }); // 10MB
  fAdapt.register(require('@fastify/compress'));
  fAdapt.register(require('@fastify/rate-limit'), {
    max: 100, // limit each IP to 100 requests per windowMs
    timeWindow: 2 * 60 * 1000, // 2 minutes
  });
  fAdapt.register(require('@fastify/helmet'), {
    contentSecurityPolicy: {
      directives: {
        defaultSrc: [`'self'`],
        styleSrc: [`'self'`, `'unsafe-inline'`],
        imgSrc: [`'self'`, 'data:', 'validator.swagger.io'],
        scriptSrc: [`'self'`, `https: 'unsafe-inline'`],
      },
    },
  });
  fAdapt.register(require('@fastify/multipart'));
  fAdapt.useStaticAssets({
    root: join(__dirname, '..', 'client'),
    prefix: '/public/',
  });

  const app = await NestFactory.create<NestFastifyApplication>(AppModule, fAdapt);
  app.useGlobalPipes(new ValidationPipe());
  app.useGlobalFilters(new AllExceptionsFilter());

  app.enableCors({
    /*
    origin: '*',
    allowedHeaders: ['Origin', 'X-Requested-With', 'Accept', 'Content-Type', 'Authorization'],
    methods: ['GET', 'PUT', 'PATCH', 'POST', 'DELETE'],
    */
    origin: true,
  });
  app.enableVersioning({
    type: VersioningType.URI,
  });

  const options = new DocumentBuilder()
    .setTitle('Api v3.0.01')
    .setDescription('청맥병원 API 문서')
    .setVersion('3.0.01')
    .build();
  const document = SwaggerModule.createDocument(app, options);
  SwaggerModule.setup('docs', app, document);

  await app.listen({
    port: 8080,
    host: process.env.NODE_ENV === 'production' ? '0.0.0.0' : '127.0.0.1',
  });

  const address = await app.getUrl();
  console.log(`🚀 Listening on: ${address}`);
  console.log(`📑 Swagger docs: ${address}/docs`);
}

bootstrap();
