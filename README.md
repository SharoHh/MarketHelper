# MarketHelper — ЮKassa Payments + Logo Update

Добавлено:
- логотип как на скриншоте
- реальное создание платежа ЮKassa
- redirect на страницу оплаты
- webhook `/api/payments/webhook`
- страница `/payment-success`
- таблица `payments`
- поле `profiles.pro_expires_at`
- Pro активируется после `payment.succeeded`

## Важно по ЮKassa

Интеграция использует официальный API ЮKassa: создание платежа `POST /v3/payments`, сценарий подтверждения `redirect`, `return_url` и заголовок `Idempotence-Key`. После создания платежа пользователя нужно отправить на `confirmation_url`.

## Запуск

```bash
npm install
npm run dev
```

## .env.local

```text
OPENAI_API_KEY=ваш_openai_key

NEXT_PUBLIC_SUPABASE_URL=https://ваш-проект.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=ваш_anon_key
SUPABASE_SERVICE_ROLE_KEY=ваш_service_role_key

YOOKASSA_SHOP_ID=ваш_shop_id
YOOKASSA_SECRET_KEY=ваш_secret_key

NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Для Vercel:

```text
NEXT_PUBLIC_APP_URL=https://ваш-домен.vercel.app
```

## Supabase

В Supabase → SQL Editor вставьте:

```text
supabase/schema.sql
```

и нажмите Run.

## Webhook ЮKassa

В кабинете ЮKassa добавьте webhook:

```text
https://ваш-домен.vercel.app/api/payments/webhook
```

Событие:

```text
payment.succeeded
```

## Безопасность

`SUPABASE_SERVICE_ROLE_KEY` нельзя использовать на frontend. Он используется только в server route webhook.


## Новый модуль: Parser AI

Добавлено:
- AI анализ карточек WB/Ozon по ссылке
- SEO audit
- Conversion audit
- score 0–100
- AI рекомендации
- parser API route

### Endpoint

```text
/api/parser/analyze
```

Сейчас используется MVP parser с mock-данными.

Следующий этап:
- реальный scraper WB/Ozon
- анализ изображений
- анализ отзывов
- конкурентная аналитика


## Новый модуль: AI Vision

Добавлено:
- загрузка фото товара
- AI анализ первого изображения
- Quality Score
- CTR Score
- Design Score
- рекомендации по улучшению
- идеи для инфографики

Endpoint:

```text
/api/photo-analysis
```

## Новый модуль: Scraper contract

Добавлен контракт API для будущего реального scraper:

```text
/api/scraper/product
```

Сейчас это placeholder. Реальный scraper можно подключить через:
- Apify
- ScraperAPI
- Playwright worker
- собственный backend
- официальные API площадок при наличии доступа

## Важно

Парсинг WB/Ozon может нарушать правила площадок, если делать его агрессивно.
Для production лучше использовать легальный источник данных, кэширование, лимиты и отдельный backend worker.


## Enterprise Architecture Pack

Добавлено:
- `/admin` — admin panel scaffold
- `/api/admin/stats`
- `/api/tracking/products`
- `/api/tracking/alerts`
- `/api/jobs/enqueue`
- `/api/telegram/webhook`
- `/api/billing/portal`
- `workers/scraper`
- `ENTERPRISE_ARCHITECTURE.md`

## Новые переменные

```text
TELEGRAM_BOT_TOKEN=your_telegram_bot_token
SCRAPER_PROVIDER=mock
APIFY_TOKEN=optional_apify_token
SCRAPERAPI_KEY=optional_scraperapi_key
```

## Supabase

Заново выполните:

```text
supabase/schema.sql
```

в Supabase SQL Editor.


## Real Scraper Layer

Добавлено:
- worker queue processing
- `npm run worker:scraper`
- providers: mock / apify / scraperapi
- tracked products UI
- scraper snapshots API
- `REAL_SCRAPER_LAYER.md`

### Локальный запуск worker

```bash
npm run worker:scraper
```

### Env

```text
SCRAPER_PROVIDER=mock
APIFY_TOKEN=optional
SCRAPERAPI_KEY=optional
```

Для production scraper лучше запускать не на Vercel, а на отдельном worker server.


## Новая SaaS модель

Добавлены тарифы:
- Бесплатно
- Базовый
- Профи
- Команда

### Новые страницы

```text
/billing
```

### Новые файлы

```text
lib/plans.js
```

### Новые таблицы

```text
teams
team_members
```

### Новые поля profiles

```text
plan
team_id
stripe_customer_id
```

После обновления снова выполните:

```text
supabase/schema.sql
```


## Dashboard Wide Layout Fix

Добавлено:
- шире dashboard на больших экранах
- нормальное заполнение пространства справа
- сетки переключаются на 2/4 колонки раньше
- карточки и поля выглядят крупнее на 2K/4K


## Billing Period Toggle

Добавлено:
- переключение месяц/год в блоке подписки
- скидка −20% при годовой оплате
- динамический пересчёт цен
- передача `billing_period` и `amount` в `/api/payments/create`

## Production UX Pack

Добавлено:
- sonner toast notifications
- loading overlay
- skeleton component
- empty state component
- onboarding hint component
- loading button component
- hover polish
- improved error feedback

После установки архива выполните:

```bash
npm install
npm run dev
```


## Генерация инфографики

Добавлено:
- новый раздел dashboard: `Инфографика`
- загрузка фото товара
- выбор WB/Ozon
- выбор стиля: чистый / премиум / яркий
- генерация:
  - главный заголовок
  - структура слайдов
  - тексты для инфографики
  - визуальная композиция
  - промпт для дизайна
- API route: `/api/infographic-generator`


## Реальная генерация PNG-инфографики

Добавлено:
- кнопка `Создать PNG-инфографику`
- OpenAI Images API route `/api/generate-infographic-image`
- preview PNG в dashboard
- скачивание `markethelper-infographic.png`

Требуется:
```text
OPENAI_API_KEY=...
```

Важно: генерация изображений может стоить дороже обычных текстовых запросов.


## Multi-slide AI Infographic Pack

Добавлено:
- генерация 5 PNG-слайдов инфографики
- gallery preview
- скачивание каждого PNG
- export ZIP через JSZip
- подготовка товара без фона

Новые routes:
```text
/api/generate-infographic-slides
/api/remove-background
```

Важно:
- генерация нескольких изображений стоит дороже обычных AI запросов
- background remover сейчас работает как AI-clean product image; для настоящей прозрачности можно позже подключить remove.bg / ClipDrop / Stability


## AI Autopilot System

Добавлено:
- новый раздел `AI Autopilot`
- единый pipeline:
  - SEO title
  - description
  - SEO keywords
  - Seller Score
  - рекомендации
  - PNG инфографика
  - 5 PNG слайдов
  - Export ZIP
- новый API route:

```text
/api/ai-autopilot
```

Важно:
- AI Autopilot может использовать несколько image-generation запросов, поэтому стоит ограничивать доступ тарифами.


## Project Workspace

Добавлено:
- раздел `Projects Workspace`
- сохранение результатов AI Autopilot в Supabase
- список проектов
- открытие проекта
- удаление проекта
- повторное скачивание ZIP
- preview инфографики и слайдов

После установки выполните SQL из:

```text
supabase/schema.sql
```


## Production Protection Layer

Добавлено:
- backend guard helper `lib/usageGuard.js`
- таблица `ai_usage`
- backend plan limits
- rate limiting для дорогих AI routes
- защита:
  - `/api/ai-autopilot`
  - `/api/generate-infographic-image`
  - `/api/generate-infographic-slides`
  - `/api/remove-background`
  - `/api/analyze-seller-score`
  - `/api/infographic-generator`
- usage endpoint:
  - `/api/usage/status`
- dashboard блок `AI Usage & Limits`

### Важно

Добавьте env:

```text
SUPABASE_SERVICE_ROLE_KEY=...
NEXT_PUBLIC_SUPABASE_URL=...
```

И выполните SQL из:

```text
supabase/schema.sql
```

Без `SUPABASE_SERVICE_ROLE_KEY` backend не сможет корректно считать usage и тарифы.


## Real Marketplace Data Layer

Добавлено:
- `lib/marketplaceParser.js`
- `/api/marketplace/parse`
- WB parser через публичный card API
- Ozon fallback parser через HTML
- сохранение snapshot в `marketplace_snapshots`
- dashboard-раздел `Real Marketplace Data`
- Seller Score и Autopilot теперь получают реальные данные карточки

### Важно про Ozon

Ozon часто защищает карточки от серверного парсинга. Для production рекомендуется подключить:
- Apify
- ScraperAPI
- Browserless
- Playwright worker


## AI Competitor Monitor

Добавлено:
- раздел `AI Competitor Monitor`
- добавление конкурентов WB/Ozon
- snapshot tracking
- обновление конкурента
- detection:
  - price change
  - rating change
  - reviews change
  - title change
  - image change
- AI summary изменений
- activity feed
- soft delete конкурента

Новые API routes:
```text
/api/competitors
/api/competitors/refresh
/api/competitors/delete
```

После установки выполните SQL из:
```text
supabase/schema.sql
```


## AI Notifications & Automation System

Добавлено:
- AI Alerts Center
- таблица `alerts`
- Dashboard notifications
- mark read / mark all read / clear
- automation route:
```text
/api/automation/run-monitoring
```
- Vercel Cron config:
```text
vercel.json
```
- AI рекомендации при изменениях конкурентов
- severity: info / warning / critical

### ENV

```text
CRON_SECRET=your-secret
SUPABASE_SERVICE_ROLE_KEY=...
OPENAI_API_KEY=...
```

### Cron

`vercel.json` запускает monitoring каждые 6 часов:

```json
{
  "path": "/api/automation/run-monitoring",
  "schedule": "0 */6 * * *"
}
```

После установки выполните SQL из:
```text
supabase/schema.sql
```


## Launch Readiness Pack

Добавлено:
- `/admin` Admin Dashboard
- `/api/admin/metrics`
- `lib/errorLogger.js`
- таблицы:
  - `error_logs`
  - `ai_cost_logs`
  - `subscriptions`
  - `payments`
- legal pages:
  - `/privacy`
  - `/terms`
  - `/refund-policy`
  - `/contacts`
- SEO pages:
  - `/wb-card-analysis`
  - `/ozon-card-analysis`
  - `/infographic-generator`
  - `/seller-score`
  - `/marketplace-ai-tools`

### Admin env

```text
ADMIN_SECRET=your-secret
SUPABASE_SERVICE_ROLE_KEY=...
```

Открой:

```text
/admin
```

и введи `ADMIN_SECRET`.


## Team Collaboration System

Добавлено:
- `/workspace`
- Workspace architecture
- Team roles:
  - owner
  - manager
  - editor
  - viewer
- Shared activity timeline
- Invite system foundation
- Team collaboration database schema

Новые таблицы:
```text
workspaces
workspace_members
workspace_invites
workspace_activity
workspace_comments
```

После установки выполните:
```text
supabase/schema.sql
```
