import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import configuration from './config/configuration.js';
import { validate as validateEnvironment } from './config/env.validation.js';
import { HealthModule } from './health/health.module.js';
import { LoggerModule } from './common/logger/logger.module.js';
import { DatabaseModule } from './infrastructure/database/database.module.js';
import { PlatformModule } from './platform/platform.module.js';

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
            load: [configuration],
            envFilePath: '.env',
            validate: validateEnvironment,
        }),
        HealthModule,
        LoggerModule,
        DatabaseModule,
        PlatformModule,

    ],
    controllers: [],
    providers: [],
})
export class AppModule { }
