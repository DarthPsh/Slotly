import { buildApp } from './app.js';
import { config } from './config.js';

const app = buildApp({ logger: { level: config.logLevel } });

try {
  await app.listen({ port: config.port, host: '0.0.0.0' });
} catch (err) {
  app.log.error(err);
  process.exit(1);
}

// TODO(модуль 11): graceful shutdown по SIGTERM
