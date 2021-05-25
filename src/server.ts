import FastifyCompress from 'fastify-compress';
import FastifyCors from 'fastify-cors';
import FastifyHelmet from 'fastify-helmet';
import FastifyMultipart from 'fastify-multipart';
import FastifyRateLimiter from 'fastify-rate-limit';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { AllExceptionsFilter } from './infrastructure/filters';

async function bootstrap() {
  const fAdapt = new FastifyAdapter({ logger: false });
  fAdapt.register(FastifyCompress);
  fAdapt.register(FastifyRateLimiter, {
    max: 100, // limit each IP to 100 requests per windowMs
    timeWindow: 2 * 60 * 1000, // 2 minutes
  });
  fAdapt.register(FastifyHelmet, {
    contentSecurityPolicy: {
      directives: {
        defaultSrc: [`'self'`],
        styleSrc: [`'self'`, `'unsafe-inline'`],
        imgSrc: [`'self'`, 'data:', 'validator.swagger.io'],
        scriptSrc: [`'self'`, `https: 'unsafe-inline'`],
      },
    },
  });
  fAdapt.register(FastifyCors, {
    origin: true,
    allowedHeaders: ['Origin', 'X-Requested-With', 'Accept', 'Content-Type', 'Authorization'],
    methods: ['GET', 'PUT', 'OPTIONS', 'POST', 'DELETE'],
  });
  fAdapt.register(FastifyMultipart);

  const app = await NestFactory.create<NestFastifyApplication>(AppModule, fAdapt);
  app.useGlobalPipes(new ValidationPipe());
  app.useGlobalFilters(new AllExceptionsFilter());

  const options = new DocumentBuilder()
    .setTitle('Api v1')
    .setDescription('청맥병원 API 문서')
    .setVersion('1.0')
    .build();
  const document = SwaggerModule.createDocument(app, options);
  SwaggerModule.setup('docs', app, document);

  await app.listen(8080, process.env.NODE_ENV === 'production' ? '0.0.0.0' : '127.0.0.1');
}
bootstrap();
