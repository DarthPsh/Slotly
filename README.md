# Slotly — стартовый проект

Каркас сквозного проекта курса. Скопируй эту папку в отдельный репозиторий (см. модуль 00).

## Запуск

```bash
cp .env.example .env
npm install
docker compose up -d     # PostgreSQL
npm test
npm run dev:api          # http://localhost:3000/health
npm run dev:web          # http://localhost:5173
```

Нужен Node 22 (см. `.nvmrc`).

## Что здесь есть

| Путь | Что это |
|---|---|
| `apps/api` | Fastify 5 + TypeScript. `buildApp()` в `app.ts` и точка входа `server.ts` |
| `apps/web` | React 18 + Vite; запросы к `/api/*` проксируются на API |
| `docker-compose.yml` | PostgreSQL 16 (Redis и остальное добавишь по ходу курса) |

Места, которые предстоит дописать, помечены `TODO(модуль N)`. Найти их: `grep -rn "TODO(модуль" apps`.
