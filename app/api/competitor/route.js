import OpenAI from "openai"

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "sk-missing"
})

function extractJson(text) {
  const match = text.match(/\{[\s\S]*\}/)
  if (!match) return null
  try { return JSON.parse(match[0]) } catch { return null }
}

export async function POST(request) {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return Response.json({ error: "OPENAI_API_KEY не задан." }, { status: 500 })
    }

    const { url, platform } = await request.json()

    if (!url || typeof url !== "string") {
      return Response.json({ error: "Вставьте ссылку на карточку конкурента." }, { status: 400 })
    }

    const platformName =
      url.includes("ozon") || platform === "ozon"
        ? "Ozon"
        : "Wildberries"

    const response = await client.responses.create({
      model: "gpt-5.2",
      instructions:
        "Ты эксперт по маркетплейсам Wildberries и Ozon. Отвечай строго валидным JSON без markdown. Не утверждай, что видел страницу напрямую, если содержимое не передано.",
      input: `
Проанализируй карточку конкурента по ссылке как источник контекста.

Ссылка:
${url}

Площадка:
${platformName}

Важно:
Ты не парсишь страницу напрямую. Сделай предварительный стратегический анализ по URL, вероятной площадке и типу карточки. Укажи, что точность повысится после добавления парсинга.

Верни строго JSON:
{
  "seo": число от 0 до 100,
  "conversion": число от 0 до 100,
  "analysis": "анализ конкурента и возможных слабых мест",
  "improve": "как обогнать конкурента списком",
  "keywords": "SEO ключи через запятую"
}`
    })

    const text = response.output_text || ""
    const parsed = extractJson(text)

    if (parsed) {
      return Response.json({
        seo: Number(parsed.seo) || 0,
        conversion: Number(parsed.conversion) || 0,
        analysis: parsed.analysis || text,
        improve: parsed.improve || "",
        keywords: parsed.keywords || ""
      })
    }

    return Response.json({
      seo: 70,
      conversion: 70,
      analysis: text || "AI не вернул анализ.",
      improve: "Добавить больше SEO ключей, улучшить структуру описания и сделать сильнее первые строки карточки.",
      keywords: "wildberries, ozon, товар, карточка товара, маркетплейс"
    })
  } catch (error) {
    return Response.json({ error: error?.message || "Ошибка AI анализа конкурента." }, { status: 500 })
  }
}
