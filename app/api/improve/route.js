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

    const { title, description, features, platform } = await request.json()
    const platformName = platform === "ozon" ? "Ozon" : "Wildberries"

    const response = await client.responses.create({
      model: "gpt-5.2",
      instructions: `Ты эксперт по карточкам товаров для ${platformName}. Верни строго валидный JSON без markdown.`,
      input: `
Улучши карточку товара для ${platformName}.

Название:
${title || "не указано"}

Описание:
${description || "не указано"}

Характеристики:
${features || "не указано"}

Верни строго JSON:
{
  "title": "улучшенный заголовок",
  "description": "улучшенное описание товара",
  "features": "улучшенный список характеристик"
}`
    })

    const text = response.output_text || ""
    const parsed = extractJson(text)

    if (parsed) {
      return Response.json({
        title: parsed.title || title || "",
        description: parsed.description || text,
        features: parsed.features || features || ""
      })
    }

    return Response.json({ title: title || "", description: text, features: features || "" })
  } catch (error) {
    return Response.json({ error: error?.message || "Ошибка улучшения карточки." }, { status: 500 })
  }
}
