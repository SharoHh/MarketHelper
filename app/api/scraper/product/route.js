export async function POST(request) {
  try {
    const { url } = await request.json()

    if (!url) {
      return Response.json(
        { error: "URL обязателен." },
        { status: 400 }
      )
    }

    const isWB = url.includes("wildberries")
    const isOzon = url.includes("ozon")

    if (!isWB && !isOzon) {
      return Response.json(
        { error: "Поддерживаются только Wildberries и Ozon." },
        { status: 400 }
      )
    }

    // Placeholder for real scraper.
    // Здесь позже можно подключить:
    // - Apify actor
    // - ScraperAPI
    // - собственный Playwright worker
    // - официальные seller/content APIs при наличии доступа

    return Response.json({
      platform: isWB ? "Wildberries" : "Ozon",
      url,
      title: "",
      price: "",
      rating: "",
      reviews: "",
      description: "",
      characteristics: {},
      images: [],
      raw: null,
      note: "Реальный scraper ещё не подключён. Это контракт API для будущего backend parser."
    })
  } catch (error) {
    return Response.json(
      { error: error?.message || "Ошибка scraper API." },
      { status: 500 }
    )
  }
}
