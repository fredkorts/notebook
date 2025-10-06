# ============================
# Notebook PWA – Makefile
# Place this file in the project root (next to docker-compose.yml)
# Usage examples:
#   make help
#   make db-up
#   make db-reset
#   make api-dev
#   make web-dev
# ============================

# ---- Config ----
COMPOSE        := docker compose
DB_SERVICE     := db
DB_CONTAINER   := notebook-pwa-db
DB_USER        := app
DB_PASS        := app
DB_NAME        := app
SHADOW_DB      := app_shadow
API_DIR        := api
WEB_DIR        := web

# psql inside container (override DB with -d)
PSQL           := docker exec -it -e PGPASSWORD=$(DB_PASS) $(DB_CONTAINER) psql -h localhost -U $(DB_USER)

# ---- Helpers ----
.DEFAULT_GOAL := help

.PHONY: help
help: ## Show this help
	@echo "Available targets:"
	@awk 'BEGIN {FS = ":.*##"; printf "\n"} /^[a-zA-Z0-9_.-]+:.*?##/ { printf "  \033[36m%-20s\033[0m %s\n", $$1, $$2 }' $(MAKEFILE_LIST)
	@echo ""

# ---- Docker: Postgres ----
.PHONY: db-up
db-up: ## Start Postgres container in background
	$(COMPOSE) up -d $(DB_SERVICE)

.PHONY: db-down
db-down: ## Stop Postgres and remove container + volume (DATA LOSS)
	$(COMPOSE) down -v

.PHONY: db-logs
db-logs: ## Tail Postgres logs
	docker logs -f $(DB_CONTAINER)

.PHONY: db-psql
db-psql: ## Open interactive psql shell to $(DB_NAME)
	$(PSQL) -d $(DB_NAME)

.PHONY: db-shadow
db-shadow: ## Create the shadow database if missing
	@$(PSQL) -d $(DB_NAME) -tAc "SELECT 1 FROM pg_database WHERE datname='$(SHADOW_DB)'" | grep -q 1 || \
		$(PSQL) -d $(DB_NAME) -c "CREATE DATABASE $(SHADOW_DB) OWNER $(DB_USER);"
	@echo "Shadow DB '$(SHADOW_DB)' is present."

.PHONY: db-grants
db-grants: ## Ensure schema privileges for app user (both DBs)
	$(PSQL) -d $(DB_NAME)      -c "GRANT USAGE, CREATE ON SCHEMA public TO $(DB_USER);"
	$(PSQL) -d $(SHADOW_DB)    -c "GRANT USAGE, CREATE ON SCHEMA public TO $(DB_USER);"
	@echo "Granted USAGE, CREATE on public schema to $(DB_USER)."

.PHONY: db-reset
db-reset: ## Recreate DB volume, start Postgres, ensure shadow DB, run migrations (DATA LOSS)
	$(COMPOSE) down -v
	$(COMPOSE) up -d $(DB_SERVICE)
	@echo "Waiting for Postgres to be ready..."
	sleep 3
	$(MAKE) db-shadow
	$(MAKE) db-grants
	$(MAKE) prisma-migrate

# ---- Prisma ----
.PHONY: prisma-migrate
prisma-migrate: ## Apply Prisma migrations (uses $(API_DIR)/.env DATABASE_URL & SHADOW_DATABASE_URL)
	cd $(API_DIR) && npx prisma migrate dev --name init && npx prisma generate

.PHONY: prisma-push
prisma-push: ## DEV-ONLY: push schema without migrations
	cd $(API_DIR) && npx prisma db push && npx prisma generate

.PHONY: prisma-studio
prisma-studio: ## Open Prisma Studio
	cd $(API_DIR) && npx prisma studio

# ---- API / Web ----
.PHONY: api-dev
api-dev: ## Run API in dev mode
	cd $(API_DIR) && npm run dev

.PHONY: web-dev
web-dev: ## Run Web in dev mode
	cd $(WEB_DIR) && npm run dev

.PHONY: api-test
api-test: ## Run API tests
	cd $(API_DIR) && npm test

.PHONY: web-test
web-test: ## Run Web tests
	cd $(WEB_DIR) && npm test

.PHONY: start
start: ## Start API and Web (two terminals recommended)
	@echo "Open two terminals and run 'make api-dev' and 'make web-dev' separately for best DX."
