# MarketHelper Real Scraper Layer

## Что добавлено

### Worker

```bash
npm run worker:scraper
```

Worker:
- берёт задачи из `scraper_jobs`
- выбирает provider
- получает данные карточки
- сохраняет `scraper_snapshots`
- обновляет `tracked_products`

### Providers

```text
workers/scraper/providers/mock-provider.js
workers/scraper/providers/apify-provider.js
workers/scraper/providers/scraperapi-provider.js
```

### Env

```text
SCRAPER_PROVIDER=mock
```

Варианты:

```text
mock
apify
scraperapi
```

Для Apify:

```text
APIFY_TOKEN=...
```

Для ScraperAPI:

```text
SCRAPERAPI_KEY=...
```

## Как работает очередь

1. Dashboard добавляет товар в tracking.
2. API создаёт запись в `tracked_products`.
3. API создаёт job в `scraper_jobs`.
4. Worker забирает queued job.
5. Worker сохраняет snapshot.
6. Dashboard/admin смогут читать историю.

## Production

Рекомендуемая схема:

```text
Vercel — Next.js frontend/API
Supabase — DB/Auth
VPS/Railway/Render — scraper worker
Proxy provider — anti-block слой
```

## Важное предупреждение

WB/Ozon могут ограничивать автоматический сбор данных.
Для production:
- соблюдайте правила площадок
- используйте легальные источники/API
- добавляйте rate limit
- кэшируйте данные
- не делайте агрессивный scraping
