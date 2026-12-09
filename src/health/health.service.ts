import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AppLogger } from '../common/logger/app-logger.service.js';

@Injectable()
export class HealthService {
    constructor(
        private readonly logger: AppLogger,
        private readonly configService: ConfigService,
    ) { }

    getHealth() {
        this.logger.log('Health check requested');

        return {
            status: 'ok',
            service: this.configService.get<string>('appName'),
            timestamp: new Date().toISOString(),
        };
    }
}
