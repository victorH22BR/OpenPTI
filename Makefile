.PHONY: up down migrate test-api test-web lint-api build-web

up:
	docker compose --env-file .env -f docker-compose.yml -f docker-compose.dev.yml up --build

down:
	docker compose --env-file .env -f docker-compose.yml -f docker-compose.dev.yml down

migrate:
	docker compose --env-file .env exec api alembic upgrade head

test-api:
	cd apps/api && pytest

test-web:
	cd apps/web && npm test

lint-api:
	cd apps/api && ruff check .

build-web:
	cd apps/web && npm run build
