# Flockwise

Open-source talent evaluation platform. Run performance reviews, manage competence frameworks, track development plans, and run 360° feedback cycles — self-hosted, no vendor lock-in.

**License:** AGPL-3.0

---

## Self-hosting quickstart

### Requirements

- Docker and Docker Compose
- A domain name (optional — works on localhost without one)

### 1. Clone and configure

```bash
git clone https://github.com/your-org/flockwise-backend
cd flockwise-backend
cp .env.example .env
```

Edit `.env` and fill in at minimum:

```env
JWT_SECRET=<generate with: openssl rand -hex 64>
MYSQL_USER=flockwise
MYSQL_PASSWORD=<strong password>
MYSQL_ROOT_PASSWORD=<strong password>
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=<your admin password>
```

### 2. Start

```bash
docker compose up -d
```

The app starts on port 3000. Caddy listens on 80/443.

If you have a domain, set `DOMAIN=yourdomain.com` in `.env` — Caddy provisions a Let's Encrypt certificate automatically.

### 3. Log in

Use the `ADMIN_EMAIL` and `ADMIN_PASSWORD` you configured. The admin account is created automatically on first boot if no users exist.

---

## Environment variables

| Variable | Required | Default | Description |
|---|---|---|---|
| `JWT_SECRET` | Yes | — | Secret for signing JWT tokens. Use `openssl rand -hex 64`. |
| `MYSQL_HOST` | Yes | `localhost` | MySQL host |
| `MYSQL_PORT` | No | `3306` | MySQL port |
| `MYSQL_USER` | Yes | — | MySQL user |
| `MYSQL_PASSWORD` | Yes | — | MySQL password |
| `MYSQL_ROOT_PASSWORD` | Yes | — | MySQL root password (Docker only) |
| `SERVICE_MASTERY_MYSQL_DATABASE` | No | `talent` | Database name |
| `ADMIN_EMAIL` | No | — | Email for the auto-created admin on first boot |
| `ADMIN_PASSWORD` | No | — | Password for the auto-created admin on first boot |
| `DOMAIN` | No | `localhost` | Public domain for Caddy HTTPS |
| `ALLOWED_ORIGINS` | No | `http://localhost:8080` | Comma-separated CORS origins |
| `PORT` | No | `3000` | App port |
| `MAIL_ENABLED` | No | `false` | Set to `true` to send emails via SMTP |
| `MAIL_HOST` | No | — | SMTP host |
| `MAIL_PORT` | No | `587` | SMTP port |
| `MAIL_USER` | No | — | SMTP username |
| `MAIL_PASSWORD` | No | — | SMTP password |
| `DEFAULT_MAIL_FROM` | No | — | Default sender address |
| `REDIS_URL` | No | — | Redis URL for shared cache (e.g. `redis://redis:6379`). Required for multi-instance deployments. |
| `THROTTLE_TTL` | No | `60000` | Rate limit window in ms (auth endpoints) |
| `THROTTLE_LIMIT` | No | `10` | Max requests per window (auth endpoints) |

---

## Enable Redis cache (optional)

Required only when running multiple app instances. Start with the Redis profile:

```bash
docker compose --profile redis up -d
```

Then set in `.env`:

```env
REDIS_URL=redis://redis:6379
```

---

## API docs

Swagger UI is available at `http://localhost:3000/docs` when the app is running.

---

## Development setup

See [CONTRIBUTING.md](CONTRIBUTING.md).

---

## Security

See [SECURITY.md](SECURITY.md) for the vulnerability disclosure policy and hardening recommendations.

---

## License

[AGPL-3.0](LICENSE) — if you run a modified version as a network service, you must publish your modifications under the same license.
