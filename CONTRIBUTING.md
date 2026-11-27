# Contributing

OpenPTI is in its foundation phase. Keep changes focused, write code and technical documentation in English, and do not add real patient data to fixtures, logs, screenshots, or tests.

## Local checks

- API: `cd apps/api && pip install -e '.[dev]' && ruff check . && pytest`
- Web: `cd apps/web && npm ci && npm test && npm run build`
- Compose configuration: `docker compose --env-file .env config --quiet`

Record significant architecture choices in `docs/architecture`. Do not describe this early foundation as clinically safe or legally compliant.
