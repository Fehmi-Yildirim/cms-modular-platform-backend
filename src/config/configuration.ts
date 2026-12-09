export default () => ({
    appName:
        process.env.APP_NAME ?? 'cms-modular-platform-backend',

    nodeEnv: process.env.NODE_ENV ?? 'development',
    port: Number.parseInt(process.env.PORT ?? '3000', 10),
    apiPrefix: process.env.API_PREFIX ?? 'api/v1',

    databaseUrl: process.env.DATABASE_URL,

    corsOrigins: (
        process.env.CORS_ORIGINS ?? 'http://localhost:5173'
    )
        .split(',')
        .map((origin) => origin.trim()),
});
