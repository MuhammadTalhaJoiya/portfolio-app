.PHONY: dev migrate seed test lint

dev:
	docker compose up --build

migrate:
	docker compose exec backend alembic upgrade head

seed:
	docker compose exec -w /app -e PYTHONPATH=/app backend python scripts/seed.py

test:
	docker compose exec backend pytest tests/ -v

lint:
	docker compose exec backend ruff check . && docker compose run --rm frontend npm run lint
