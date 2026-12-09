import {
    INestApplication,
    ValidationPipe,
} from '@nestjs/common';
import {
    afterAll,
    beforeAll,
    describe,
    expect,
    it,
} from '@jest/globals';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module.js';

describe('Health endpoint (e2e)', () => {
    let app: INestApplication;

    beforeAll(async () => {
        const moduleFixture = await Test.createTestingModule({
            imports: [AppModule],
        }).compile();

        app = moduleFixture.createNestApplication();

        app.setGlobalPrefix('api/v1');

        app.useGlobalPipes(
            new ValidationPipe({
                whitelist: true,
                forbidNonWhitelisted: true,
                transform: true,
            }),
        );

        await app.init();
    });

    afterAll(async () => {
        await app.close();
    });

    it('GET /api/v1/health should return application health status', async () => {
        await request(app.getHttpServer())
            .get('/api/v1/health')
            .expect(200)
            .expect((response) => {
                expect(response.body.status).toBe('ok');
                expect(response.body.service).toBe(
                    'cms-modular-platform-backend',
                );
                expect(response.body.timestamp).toBeDefined();
            });
    });
});
