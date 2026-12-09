# CMS-Modular Platform – Backend

## Overview

The CMS-Modular Platform backend is the central backend application for the CMS-Modular Platform.

The platform is designed as a modular business application platform that will allow organizations to manage websites, portals, dashboards, content, and business applications.

The backend follows a modular monolith architecture, with clear boundaries between platform functionality, business modules, and technical infrastructure.

The CMS-Modular Platform is developed as a fully independent, standalone product. It has its own codebase, frontend, backend, database, infrastructure, and development lifecycle. It must be able to operate independently without requiring MatchIT or any other external application.

## Architecture

The target architecture is organized around three main areas:

- **Platform:** Shared platform functionality, including organizations, users, memberships, authentication, authorization, and configuration.
- **Modules:** Independent business modules such as CRM, HR, Asset Management, Booking, E-commerce, and MatchIT.
- **Infrastructure:** Shared technical services such as database access, logging, and application infrastructure.

These are architectural targets. Platform Core functionality and business modules are not yet implemented in Phase 1.

The architecture is intended to support multi-tenancy and centralized backend authorization.

MatchIT will eventually be integrated as a platform module. This integration is explicitly planned for Phase 6, after the standalone platform has been completed, tested, and validated. MatchIT is not a dependency for developing or operating the standalone platform.

## Technology Stack

The backend currently uses:

- NestJS
- TypeScript
- PostgreSQL
- Prisma ORM
- REST API
- Swagger / OpenAPI
- Jest
- ESLint
- Docker Compose for local PostgreSQL development

Exact dependency versions are maintained in `package.json`.

## Project Structure

```text
src/
├── config/
├── common/
├── infrastructure/
│   └── database/
├── health/
├── platform/
└── modules/

prisma/
test/
```

The structure will evolve as platform functionality is implemented.

## Development Setup

### Prerequisites

Install the following tools:

- Node.js 22.12 or later
- npm 11 or later
- Docker Desktop with Docker Compose

### Installation

Install the project dependencies:

```bash
npm install
```

### Environment Configuration

Create a local `.env` file based on `.env.example`.

Update the environment variables to match your local development environment.

The default local database configuration uses:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5433/cms_modular_platform?schema=public"
```

Never commit `.env` files or other files containing secrets.

### Database Setup

Start the PostgreSQL container:

```bash
docker compose up -d
```

Check whether the container is running:

```bash
docker compose ps
```

The local PostgreSQL instance is exposed on port `5433` to avoid conflicts with other local PostgreSQL instances.

The database data is stored in a persistent Docker volume.

Generate the Prisma Client:

```bash
npm run prisma:generate
```

### Development Server

Start the application:

```bash
npm run start:dev
```

The backend is available at:

```text
http://localhost:3000
```

### API Documentation

Swagger / OpenAPI documentation is available at:

```text
http://localhost:3000/api/v1/docs
```

### Health Check

The health endpoint is available at:

```text
http://localhost:3000/api/v1/health
```

## Build and Quality Checks

### Build

```bash
npm run build
```

### Lint

```bash
npm run lint
```

### Unit Tests

```bash
npm test
```

### Unit Test Coverage

```bash
npm run test:cov
```

### End-to-End Tests

```bash
npm run test:e2e
```

## Database Commands

The following Prisma commands are available:

```bash
npm run prisma:generate
npm run prisma:migrate
npm run prisma:deploy
npm run prisma:studio
```

Database schema changes and migrations must be introduced deliberately and validated before being applied.

## Troubleshooting

### PostgreSQL is not available

Check the Docker container status:

```bash
docker compose ps
```

If the container is not running, start it:

```bash
docker compose up -d
```

### Database connection fails

Verify that:

- Docker Desktop is running.
- The PostgreSQL container is healthy.
- The `.env` file contains the correct `DATABASE_URL`.
- Port `5433` is available.

### Prisma Client is outdated

Regenerate the Prisma Client:

```bash
npm run prisma:generate
```

### Environment configuration errors

Verify that all required environment variables are present and contain valid values.

Use `.env.example` as the reference for the expected configuration.

## Architectural Principles

- Modular monolith architecture.
- Clear separation of platform functionality and business modules.
- Multi-tenancy as a platform architecture requirement.
- Centralized backend authorization.
- Explicit module boundaries and responsibilities.
- Shared infrastructure without unnecessary coupling.
- Independent standalone platform operation.
- Clearly defined module integration boundaries.
- External application integration only when explicitly planned in the project roadmap.

## Development Status

**Current phase:** Phase 1 – Development Foundation

The initial backend foundation is being prepared.

Current foundations include:

- NestJS application structure.
- Centralized environment configuration.
- PostgreSQL connectivity through Prisma.
- Global request validation.
- Global exception handling.
- Application logging.
- Swagger / OpenAPI documentation.
- Health check endpoint.
- Unit and end-to-end test configuration.

Platform Core functionality, authentication, authorization, business modules, and other platform capabilities will be implemented in their designated development phases.

The platform is being developed and validated independently of MatchIT and other external applications.

MatchIT integration is planned exclusively for **Phase 6 – MatchIT Integration**. It will take place only after the standalone platform has been completed, tested, and validated. MatchIT will then be integrated as a module without making it a dependency for the standalone platform.

## License

UNLICENSED – Private project.