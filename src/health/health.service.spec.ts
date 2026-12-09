import { describe, expect, it, jest } from '@jest/globals';
import type { ConfigService } from '@nestjs/config';
import type { AppLogger } from '../common/logger/app-logger.service.js';
import { HealthService } from './health.service.js';

describe('HealthService', () => {
    it('should return the application health status', () => {
        const logger = {
            log: jest.fn(),
        } as unknown as AppLogger;

        const configService = {
            get: jest.fn().mockReturnValue('cms-modular-platform-backend'),
        } as unknown as ConfigService;

        const healthService = new HealthService(
            logger,
            configService,
        );

        const result = healthService.getHealth();

        expect(result.status).toBe('ok');
        expect(result.service).toBe('cms-modular-platform-backend');
        expect(new Date(result.timestamp).toISOString()).toBe(
            result.timestamp,
        );

        expect(logger.log).toHaveBeenCalledWith(
            'Health check requested',
        );
    });
});
