import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
    DocumentBuilder,
    SwaggerModule,
} from '@nestjs/swagger';
import { HttpExceptionFilter } from './common/filters/http-exception.filter.js';

import { AppModule } from './app.module.js';

async function bootstrap(): Promise<void> {
    const app = await NestFactory.create(AppModule);
    const configService = app.get(ConfigService);

    const apiPrefix = configService.get<string>('apiPrefix', 'api/v1');
    const port = configService.get<number>('port', 3000);
    const corsOrigins = configService.get<string[]>('corsOrigins', [
        'http://localhost:5173',
    ]);

    app.setGlobalPrefix(apiPrefix);
    app.useGlobalFilters(new HttpExceptionFilter());

    app.useGlobalPipes(
        new ValidationPipe({
            whitelist: true,
            forbidNonWhitelisted: true,
            transform: true,
        }),
    );

    app.enableCors({
        origin: corsOrigins,
    });

    const swaggerConfig = new DocumentBuilder()
        .setTitle(configService.get<string>('appName', 'CMS-Modular Platform API'))
        .setDescription('API documentation for the CMS-Modular Platform backend.')
        .setVersion('1.0')
        .build();

    const document = SwaggerModule.createDocument(app, swaggerConfig);

    SwaggerModule.setup(`${apiPrefix}/docs`, app, document);

    await app.listen(port);
}

void bootstrap();
