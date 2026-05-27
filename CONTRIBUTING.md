# Contributing

## Prerequisites

- Node.js 22+
- Docker and Docker Compose
- npm

## Local setup

```bash
git clone https://github.com/your-org/flockwise-backend
cd flockwise-backend
cp .env.example .env       # fill in required values
docker compose up mysql -d # start MySQL only
npm install
npm run prisma:migrate      # apply migrations
npm run start:dev           # start in watch mode
```

Swagger docs are available at `http://localhost:3000/docs`.

## Making changes

- One feature or fix per pull request
- Add or update tests for any changed behaviour
- Run `npm run lint` and `npx tsc --noEmit` before pushing — CI enforces both
- Follow the existing module structure: controller → service → repository

## Module structure

```
src/modules/<name>/
  controller/   HTTP layer
  services/     business logic
  repository/   Prisma queries
  dto/          request/response shapes
  entities/     domain entities
```

## Database changes

Create a named migration:

```bash
npm run db:create <migration_name>
```

Never hand-edit migration files. Always regenerate the Prisma client after schema changes:

```bash
npm run prisma:update
```

## Running tests

```bash
npm test
```

## Commit style

Use conventional commits: `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`.
