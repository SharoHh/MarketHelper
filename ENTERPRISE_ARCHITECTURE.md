# MarketHelper Enterprise Architecture Pack

## Что добавлено

### 1. Admin Panel

Route:

```text
/admin
```

Показывает:
- платежи
- AI usage
- tracked products
- worker scaffold
- billing scaffold

### 2. Seller Analytics Foundation

Таблицы:
- tracked_products
- scraper_snapshots
- tracking_alerts
- scraper_jobs
- admin_audit_logs

### 3. Scraper Worker Scaffold

Папка:

```text
workers/scraper
```

Содержит:
- worker.js
- playwright-parser.example.js
- README

### 4. Telegram Bot Scaffold

Endpoint:

```text
/api/telegram/webhook
```

Команды:
- /start
- /analyze
- /generate
- /profit
- /keywords

### 5. Billing Portal Scaffold

Endpoint:

```text
/api/billing/portal
```

### 6. Jobs Queue API

Endpoint:

```text
/api/jobs/enqueue
```

## Production Architecture

```text
Next.js App
  ├─ Landing
  ├─ Dashboard
  ├─ Admin
  ├─ API routes
  └─ Supabase client

Supabase
  ├─ Auth
  ├─ profiles
  ├─ payments
  ├─ usage_limits
  ├─ tracked_products
  ├─ scraper_jobs
  ├─ scraper_snapshots
  └─ tracking_alerts

Worker Server
  ├─ Playwright / Apify / ScraperAPI
  ├─ proxy rotation
  ├─ queue processing
  └─ snapshots

Telegram Bot
  └─ webhook to Next.js API

Payments
  ├─ ЮKassa payment create
  ├─ webhook
  └─ profile Pro activation
```

## Важное ограничение

Реальный scraping WB/Ozon нельзя делать агрессивно с Vercel serverless.
Для production лучше использовать отдельный worker:
- VPS
- Railway
- Render
- Fly.io
- Hetzner
- отдельный Docker worker

## Следующий реальный этап

1. Выбрать scraper-провайдера:
   - Apify
   - ScraperAPI
   - Playwright + proxy
2. Подключить worker к Supabase.
3. Обрабатывать scraper_jobs.
4. Сохранять scraper_snapshots.
5. Выводить графики в dashboard.
