// Вся конфигурация читается из переменных окружения в одном месте (12-factor, модуль 4).
export const config = {
  port: Number(process.env.PORT ?? 3000),
  logLevel: process.env.LOG_LEVEL ?? 'info',
  databaseUrl: process.env.DATABASE_URL ?? '',
} as const;
