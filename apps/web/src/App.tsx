import { useEffect, useState } from 'react';

type Health = { status: string; uptime: number };

export function App() {
  const [health, setHealth] = useState<Health | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/health')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then(setHealth)
      .catch((e: Error) => setError(e.message));
  }, []);

  return (
    <main style={{ fontFamily: 'system-ui', padding: 24 }}>
      <h1>Slotly</h1>
      <p>Онлайн-запись к мастерам. Этот экран вырастет в продукт по ходу курса.</p>
      {error && <p style={{ color: 'crimson' }}>API недоступен: {error}</p>}
      {health && <p>API: {health.status}, uptime {health.uptime.toFixed(1)}s</p>}
      {/* TODO(модуль 8): каталог мастеров, выбор слота, форма записи */}
    </main>
  );
}
