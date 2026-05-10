import OpenAI from "openai"

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "sk-missing"
})

export async function POST(request) {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return Response.json({ error: "OPENAI_API_KEY не задан." }, { status: 500 })
    }

    const { type, product, advantages, tone, platform } = await request.json()
    const platformName = platform === "ozon" ? "Ozon" : "Wildberries"

    const task = type === "title"
      ? `Сгенерируй 5 вариантов SEO-заголовка для карточки товара на ${platformName}.`
      : `Сгенерируй продающее описание для карточки товара на ${platformName}.`

    const response = await client.responses.create({
      model: "gpt-5.2",
      instructions:
        "Ты эксперт по карточкам товаров для российских маркетплейсов. Пиши на русском языке. Не обещай невозможного. Текст должен быть готов к вставке в карточку товара.",
      input: `${task}

Товар: ${product}
Преимущества: ${advantages || "не указаны"}
Стиль: ${tone}

Требования:
- Пиши понятно и структурно.
- Не используй markdown-таблицы.
- Для описания: 2 коротких абзаца + список из 4 преимуществ.
- Для заголовков: только список вариантов, каждый с новой строки.
- Не добавляй пояснений вне результата.`
    })

    return Response.json({ text: response.output_text || "AI не вернул текст." })
  } catch (error) {
    return Response.json({ error: error?.message || "Ошибка AI API." }, { status: 500 })
  }
}
