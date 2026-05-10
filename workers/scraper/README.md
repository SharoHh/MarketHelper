# Scraper Worker

Это scaffold для отдельного worker-процесса.

## Задача

Worker должен:
1. брать задачи из `scraper_jobs`
2. открывать WB/Ozon карточку через Playwright/Apify/ScraperAPI
3. извлекать:
   - title
   - price
   - rating
   - reviews
   - description
   - characteristics
   - images
4. сохранять результат в `scraper_snapshots`
5. обновлять `tracked_products`
6. создавать alerts при изменениях

## Production рекомендации

- не запускать aggressive scraping с Vercel serverless
- использовать отдельный VPS/worker
- добавить proxy rotation
- добавить rate limits
- добавить retry/backoff
- кэшировать результаты
- уважать правила площадок
