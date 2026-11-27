# OpenPTI

OpenPTI is a local-first, self-hosted workspace for multidisciplinary clinical documentation and Individualized Therapeutic Plans. This repository currently contains the Phase 0/1 foundation only; it does not yet store patient records or provide authentication.

## Requirements

- Docker Engine with Compose v2
- Git

## Run locally

```sh
cp .env.example .env
# Edit .env and set a unique POSTGRES_PASSWORD.
docker compose --env-file .env -f docker-compose.yml -f docker-compose.dev.yml up --build
```

Open <http://localhost:5173>. The API liveness endpoint is <http://localhost:8000/api/v1/health/live>; readiness, which checks PostgreSQL connectivity, is <http://localhost:8000/api/v1/health/ready>.

Run schema migrations after starting the services:

```sh
docker compose --env-file .env exec api alembic upgrade head
```

The database and Redis have no host-published ports. Web and API bind to loopback for local development. This Compose setup is not a production deployment and does not provide remote access, TLS termination, authentication, backup encryption, or a tested restore process. Do not use it for real clinical information.

For a production-mode image build, use `docker compose --env-file .env -f docker-compose.yml -f docker-compose.prod.yml up --build -d`. The web image then serves static assets through Nginx and proxies API requests. Ports remain loopback-bound; put a separately managed TLS/VPN gateway in front only after completing the identity, backup, and operational work. This mode is an image/runtime separation, not a production security sign-off.

## Validation

API: `cd apps/api && pip install -e '.[dev]' && pytest`  
Web: `cd apps/web && npm ci && npm test && npm run build`

## Project structure

- `apps/api`: FastAPI service and Alembic migrations
- `apps/web`: React and TypeScript foundation UI
- `docs/architecture`: architecture overview and decisions
- `docker-compose*.yml`: local stack and development overrides

See [architecture documentation](docs/architecture/README.md) for decisions, boundaries, and open risks. Development is incremental; the next phase is identity and access control.
