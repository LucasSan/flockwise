# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Start MySQL only (local dev)
pnpm mysql:start

# Start full self-hosted stack (app + MySQL + Caddy)
pnpm docker:up

# Development (watch mode)
pnpm start:dev

# Build
pnpm build

# Lint (auto-fixes)
pnpm lint

# Run all tests
pnpm test

# Prisma: create a new migration
pnpm db:create <migration_name>

# Prisma: apply pending migrations
pnpm prisma:migrate

# Prisma: regenerate Prisma client after schema changes
pnpm prisma:update

# Prisma: seed the database
pnpm prisma:seed
```

Swagger docs are available at `/docs` when the app is running.

## Architecture

NestJS backend using **Fastify** (not Express) as the HTTP adapter, with **Prisma** as the ORM against a **MySQL** database.

### Module structure

Each feature lives under `src/modules/<name>/` and follows a consistent three-layer pattern:

- **Controller** (`controller/`) — handles HTTP, maps request params to service calls
- **Service** (`services/`) — business logic
- **Repository** (`repository/`) — direct Prisma queries, one file per domain entity

Modules are registered in `src/core-app.module.ts`.

### Path aliases (tsconfig.json)

| Alias | Maps to |
|-------|---------|
| `@auth/*` | `src/auth/*` |
| `@database/*` | `src/database/*` |
| `@modules/*` | `src/modules/*` |
| `@common/*` | `src/common/*` |

### Auth

- Global `JwtAuthGuard` is applied to all routes via `APP_GUARD` in `CoreAppModule`.
- Use the `@IsPublic()` decorator to opt a route out of JWT auth.
- `UserPerfil` names `"god"` and `"admin"` act as super-user roles in several permission checks inside repositories.
- Permission checks use the `@Permission()` decorator + `PermissionGuard`. Permissions are loaded onto `request.user.permissions` by the JWT strategy.

### Data scoping

All data is scoped to `organizationId`. Services receive the authenticated `User` entity and pass `user.organizationId` to repository queries to enforce tenant isolation.

### Pagination

Use the `Pagination` class from `@common/helpers/pagination`. Repositories accept a `QueryParams` object (`{ pagination, orderBy, organizationId, evaluationCycleId }`). Both `offset` and `limit` must be provided together or omitted entirely.

### Prisma schema location

The Prisma schema is at `src/database/schema.prisma` (non-standard location; configured in `package.json`). Run `pnpm prisma:update` after any schema change to regenerate the client.

### Key domain concepts

- **EvaluationCycle** — time-boxed review period scoped to an organization
- **Evaluation** — a single evaluation of a `User` by an `evaluatorId`, typed by `EvaluationTypeEnum` (`AUTO`, `LEADER`, `PAIR`, `FEEDBACK`)
- **ItemCompetences** — individual items within a `Competence`, each with weighted scores per evaluator type (`autoWeight`, `leaderWeight`, `pairsWeight`)
- **UserScore** — aggregated final scores per user per cycle (`autoScore`, `leaderScore`, `pairScore`, `firstFinalScore`)
- **UserPerfil** — role/profile that carries `PerfilPermissions`, controlling feature access
- **UserIDP** — individual development plan items linked to a user and optionally a competence
