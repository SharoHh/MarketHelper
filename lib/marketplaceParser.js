function detectPlatform(url) {
  if (!url) return "unknown"

  if (url.includes("wildberries.ru") || url.includes("wb.ru")) {
    return "wb"
  }

  if (url.includes("ozon.ru")) {
    return "ozon"
  }

  return "unknown"
}

function extractWbId(url) {
  const match = url.match(/catalog\/(\d+)/) || url.match(/\/(\d+)\/detail/)
  return match?.[1] || null
}

function extractOzonSlug(url) {
  try {
    const parsed = new URL(url)
    return parsed.pathname
  } catch {
    return null
  }
}

function cleanText(value) {
  if (!value) return ""
  return String(value).replace(/\s+/g, " ").trim()
}

async function parseWildberries(url) {
  const nmId = extractWbId(url)

  if (!nmId) {
    throw new Error("Не удалось определить ID товара Wildberries из ссылки.")
  }

  const cardUrl = `https://card.wb.ru/cards/v2/detail?appType=1&curr=rub&dest=-1257786&spp=30&nm=${nmId}`

  const response = await fetch(cardUrl, {
    headers: {
      "User-Agent": "Mozilla/5.0 MarketHelperBot/1.0"
    },
    cache: "no-store"
  })

  if (!response.ok) {
    throw new Error("Wildberries не вернул данные карточки.")
  }

  const json = await response.json()
  const product = json?.data?.products?.[0]

  if (!product) {
    throw new Error("Товар Wildberries не найден.")
  }

  const price =
    product.salePriceU
      ? Math.round(product.salePriceU / 100)
      : product.priceU
        ? Math.round(product.priceU / 100)
        : null

  const oldPrice =
    product.priceU && product.salePriceU && product.priceU !== product.salePriceU
      ? Math.round(product.priceU / 100)
      : null

  const imageBase = `https://basket-01.wbbasket.ru/vol${String(nmId).slice(0, -5)}/part${String(nmId).slice(0, -3)}/${nmId}/images/big/1.webp`

  return {
    platform: "wb",
    product_id: nmId,
    url,
    title: cleanText(product.name),
    brand: cleanText(product.brand),
    price,
    old_price: oldPrice,
    rating: product.reviewRating || null,
    reviews_count: product.feedbacks || 0,
    orders_count: product.volume || null,
    images: [imageBase],
    characteristics: product.options || [],
    raw: product,
    parsed_at: new Date().toISOString()
  }
}

async function parseOzonFallback(url) {
  const response = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 MarketHelperBot/1.0",
      "Accept-Language": "ru-RU,ru;q=0.9,en;q=0.8"
    },
    cache: "no-store"
  })

  if (!response.ok) {
    throw new Error("Ozon не вернул страницу товара.")
  }

  const html = await response.text()

  const title =
    html.match(/<title>(.*?)<\/title>/i)?.[1]
      ?.replace(/\s*\|\s*OZON.*$/i, "") ||
    html.match(/"name":"([^"]+)"/)?.[1] ||
    ""

  const priceMatch =
    html.match(/"price":"?(\d+)"?/) ||
    html.match(/"finalPrice":"?(\d+)"?/) ||
    html.match(/(\d[\d\s]{2,})\s*₽/)

  const ratingMatch = html.match(/"ratingValue":"?([\d.]+)"?/)
  const reviewMatch = html.match(/"reviewCount":"?(\d+)"?/)

  const imageMatch =
    html.match(/"image":"([^"]+)"/) ||
    html.match(/property="og:image"\s*content="([^"]+)"/i)

  return {
    platform: "ozon",
    product_id: extractOzonSlug(url),
    url,
    title: cleanText(title),
    brand: "",
    price: priceMatch ? Number(String(priceMatch[1]).replace(/\s/g, "")) : null,
    old_price: null,
    rating: ratingMatch ? Number(ratingMatch[1]) : null,
    reviews_count: reviewMatch ? Number(reviewMatch[1]) : null,
    orders_count: null,
    images: imageMatch?.[1] ? [imageMatch[1].replace(/\\u002F/g, "/")] : [],
    characteristics: [],
    raw: {
      source: "html_fallback",
      note: "Ozon часто защищает карточки от серверного парсинга. Для production лучше подключить ScraperAPI/Apify."
    },
    parsed_at: new Date().toISOString()
  }
}

export async function parseMarketplaceProduct(url) {
  const platform = detectPlatform(url)

  if (platform === "wb") {
    return parseWildberries(url)
  }

  if (platform === "ozon") {
    return parseOzonFallback(url)
  }

  throw new Error("Поддерживаются только ссылки Wildberries и Ozon.")
}

export function normalizeProductForAi(product) {
  return {
    platform: product.platform,
    product_id: product.product_id,
    title: product.title,
    brand: product.brand,
    price: product.price,
    old_price: product.old_price,
    rating: product.rating,
    reviews_count: product.reviews_count,
    orders_count: product.orders_count,
    images: product.images,
    characteristics: product.characteristics,
    url: product.url,
    parsed_at: product.parsed_at
  }
}
