import Fastify, { type FastifyInstance } from 'fastify';

// buildApp отделён от server.ts, чтобы тесты могли поднимать приложение без сети
// (app.inject). Этот приём используется во всём курсе.
export function buildApp(opts: { logger?: boolean | object } = {}): FastifyInstance {
  const app = Fastify({ logger: opts.logger ?? false });

  app.get('/health', async () => ({ status: 'ok', uptime: process.uptime() }));

  // TODO(модуль 4): подключи роуты masters / slots / bookings
  // TODO(модуль 6): добавь проверку БД в /ready
  // TODO(модуль 14): добавь /metrics

  return app;
}
