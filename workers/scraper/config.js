export function getScraperProvider() {
  return process.env.SCRAPER_PROVIDER || "mock"
}

export function detectPlatform(url) {
  if (url.includes("ozon")) return "ozon"
  if (url.includes("wildberries")) return "wildberries"
  return "unknown"
}
