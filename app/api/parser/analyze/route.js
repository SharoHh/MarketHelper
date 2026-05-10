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
        { error: "Поддерживаются только WB и Ozon." },
        { status: 400 }
      )
    }

    const platform = isWB ? "Wildberries" : "Ozon"

    // MVP mock parser
    // Следующий этап — реальный scraper/API parser

    const card = {
      platform,
      title: platform === "Wildberries"
        ? "Женская сумка через плечо"
        : "Беспроводные наушники Bluetooth",
      price: platform === "Wildberries" ? "2 490 ₽" : "3 990 ₽",
      rating: platform === "Wildberries" ? "4.7" : "4.8",
      reviews: platform === "Wildberries" ? "12 431" : "8 294",
      description:
        "Карточка содержит базовое SEO и продающее описание, однако первые строки недостаточно сильные для высокой конверсии."
    }

    const analysis = {
      seo_score: "81/100",
      cvr_score: "74/100",
      readability: "89/100",
      seo_issues: [
        "Недостаточно SEO ключей в первых строках описания.",
        "Название можно усилить коммерческими триггерами.",
        "Мало характеристик, влияющих на ранжирование."
      ],
      recommendations: [
        "Добавьте ключевые запросы в первые 160 символов.",
        "Усильте УТП товара и преимущества.",
        "Добавьте больше конкретики и характеристик.",
        "Используйте эмоциональные триггеры в описании."
      ],
      conversion_audit:
        "Карточка выглядит перспективной, но уступает конкурентам по структуре описания и SEO насыщенности. Первые строки описания не создают сильного желания купить товар."
    }

    return Response.json({
      success: true,
      card,
      analysis
    })
  } catch (error) {
    return Response.json(
      { error: error?.message || "Ошибка parser API" },
      { status: 500 }
    )
  }
}
