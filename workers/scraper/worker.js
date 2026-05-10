import { createClient } from "@supabase/supabase-js"
import { getScraperProvider, detectPlatform } from "./config.js"
import { scrapeWithMock } from "./providers/mock-provider.js"
import { scrapeWithApify } from "./providers/apify-provider.js"
import { scrapeWithScraperApi } from "./providers/scraperapi-provider.js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !serviceKey) {
  console.error("NEXT_PUBLIC_SUPABASE_URL или SUPABASE_SERVICE_ROLE_KEY не заданы.")
  process.exit(1)
}

const supabase = createClient(supabaseUrl, serviceKey)

async function scrape(payload) {
  const provider = getScraperProvider()
  const platform = payload.platform || detectPlatform(payload.url)

  if (provider === "apify") {
    return scrapeWithApify({ ...payload, platform })
  }

  if (provider === "scraperapi") {
    return scrapeWithScraperApi({ ...payload, platform })
  }

  return scrapeWithMock({ ...payload, platform })
}

async function processJob(job) {
  const payload = job.payload || {}

  await supabase
    .from("scraper_jobs")
    .update({
      status: "running",
      attempts: (job.attempts || 0) + 1,
      updated_at: new Date().toISOString()
    })
    .eq("id", job.id)

  try {
    const result = await scrape(payload)

    let productId = payload.product_id || null

    if (productId) {
      await supabase
        .from("tracked_products")
        .update({
          last_price: result.price,
          last_rating: result.rating,
          last_reviews: result.reviews,
          last_snapshot_at: new Date().toISOString()
        })
        .eq("id", productId)
    }

    await supabase.from("scraper_snapshots").insert({
      product_id: productId,
      platform: result.platform,
      url: result.url,
      title: result.title,
      price: result.price,
      rating: result.rating,
      reviews: result.reviews,
      description: result.description,
      characteristics: result.characteristics,
      images: result.images,
      raw: result.raw
    })

    await supabase
      .from("scraper_jobs")
      .update({
        status: "done",
        updated_at: new Date().toISOString()
      })
      .eq("id", job.id)

    console.log(`Job ${job.id} done`)
  } catch (error) {
    await supabase
      .from("scraper_jobs")
      .update({
        status: "failed",
        error: error.message,
        updated_at: new Date().toISOString()
      })
      .eq("id", job.id)

    console.error(`Job ${job.id} failed:`, error.message)
  }
}

async function poll() {
  const { data: jobs, error } = await supabase
    .from("scraper_jobs")
    .select("*")
    .eq("status", "queued")
    .order("created_at", { ascending: true })
    .limit(3)

  if (error) {
    console.error(error)
    return
  }

  for (const job of jobs || []) {
    await processJob(job)
  }
}

async function main() {
  console.log("MarketHelper scraper worker started")
  console.log(`Provider: ${getScraperProvider()}`)

  while (true) {
    await poll()
    await new Promise((resolve) => setTimeout(resolve, 5000))
  }
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
