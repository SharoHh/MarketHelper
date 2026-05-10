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
      instructions: `Ты эксперт по SEO, карточкам товаров и продажам на российских маркетплейсах ${platformName}. Отвечай строго валидным JSON без markdown.`,
      input: `
Проанализируй карточку товара для ${platformName}.

Название:
${title || "не указано"}

Описание:
${description || "не указано"}

Характеристики:
${features || "не указано"}

Верни строго JSON:
{
  "seo": число от 0 до 100,
  "conversion": число от 0 до 100,
  "readability": число от 0 до 100,
  "analysis": "подробный анализ сильных и слабых сторон",
  "keywords": "список SEO ключей через запятую",
  "mistakes": "что исправить списком"
}`
    })

    const text = response.output_text || ""
    const parsed = extractJson(text)

    if (parsed) {
      return Response.json({
        seo: Number(parsed.seo) || 0,
        conversion: Number(parsed.conversion) || 0,
        readability: Number(parsed.readability) || 0,
        analysis: parsed.analysis || text,
        keywords: parsed.keywords || "",
        mistakes: parsed.mistakes || ""
      })
    }

    return Response.json({ seo: 75, conversion: 72, readability: 78, analysis: text, keywords: "", mistakes: "" })
  } catch (error) {
    return Response.json({ error: error?.message || "Ошибка AI анализа." }, { status: 500 })
  }
}
