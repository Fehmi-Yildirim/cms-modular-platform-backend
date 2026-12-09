import { plainToInstance } from 'class-transformer';
import {
    IsIn,
    IsInt,
    IsString,
    IsUrl,
    Max,
    Min,
    validateSync,
} from 'class-validator';

class EnvironmentVariables {
    @IsString()
    APP_NAME!: string;

    @IsIn(['development', 'production', 'test'])
    NODE_ENV!: string;

    @IsInt()
    @Min(1)
    @Max(65535)
    PORT!: number;

    @IsString()
    API_PREFIX!: string;

    @IsUrl({
        protocols: ['postgres', 'postgresql'],
        require_tld: false,
    })
    DATABASE_URL!: string;

    @IsString()
    CORS_ORIGINS!: string;
}

export function validate(config: Record<string, unknown>) {
    const validatedConfig = plainToInstance(
        EnvironmentVariables,
        {
            APP_NAME: config.APP_NAME ?? 'cms-modular-platform-backend',
            NODE_ENV: config.NODE_ENV ?? 'development',
            PORT: config.PORT ?? 3000,
            API_PREFIX: config.API_PREFIX ?? 'api/v1',
            DATABASE_URL: config.DATABASE_URL,
            CORS_ORIGINS:
                config.CORS_ORIGINS ?? 'http://localhost:5173',
        },
        {
            enableImplicitConversion: true,
        },
    );

    const errors = validateSync(validatedConfig);

    if (errors.length > 0) {
        throw new Error(
            `Environment validation failed: ${errors
                .map((error) => Object.values(error.constraints ?? {}).join(', '))
                .join('; ')}`,
        );
    }

    return validatedConfig;
}
