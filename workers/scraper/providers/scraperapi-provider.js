export async function scrapeWithScraperApi({ url, platform }) {
  const apiKey = process.env.SCRAPERAPI_KEY

  if (!apiKey) {
    throw new Error("SCRAPERAPI_KEY не задан.")
  }

  const endpoint = new URL("https://api.scraperapi.com")
  endpoint.searchParams.set("api_key", apiKey)
  endpoint.searchParams.set("url", url)
  endpoint.searchParams.set("render", "true")

  const response = await fetch(endpoint.toString())

  if (!response.ok) {
    throw new Error(`ScraperAPI error: ${response.status}`)
  }

  const html = await response.text()

  return {
    platform,
    url,
    title: extractTitle(html) || `${platform} product`,
    price: null,
    rating: null,
    reviews: null,
    description:
      "HTML получен через ScraperAPI. Добавьте DOM parsing под конкретную площадку.",
    characteristics: {},
    images: [],
    raw: {
      provider: "scraperapi",
      html_sample: html.slice(0, 2000)
    }
  }
}

function extractTitle(html) {
  const match = html.match(/<title[^>]*>(.*?)<\/title>/i)
  return match ? match[1].replace(/\s+/g, " ").trim() : ""
}
