import OpenAI from "openai"

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "sk-missing"
})

function extractJson(text) {
  const match = text.match(/\{[\s\S]*\}/)
  if (!match) return null

  try {
    return JSON.parse(match[0])
  } catch {
    return null
  }
}

export async function POST(request) {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return Response.json(
        { error: "OPENAI_API_KEY не задан." },
        { status: 500 }
      )
    }

    const formData = await request.formData()
    const image = formData.get("image")

    if (!image) {
      return Response.json(
        { error: "Фото не загружено." },
        { status: 400 }
      )
    }

    const bytes = await image.arrayBuffer()
    const buffer = Buffer.from(bytes)
    const base64 = buffer.toString("base64")
    const mimeType = image.type || "image/jpeg"

    const response = await client.responses.create({
      model: "gpt-5.2",
      instructions:
        "Ты эксперт по визуалу карточек Wildberries и Ozon. Анализируй фото товара с точки зрения CTR, композиции, читаемости инфографики и конверсии. Верни строго JSON без markdown.",
      input: [
        {
          role: "user",
          content: [
            {
              type: "input_text",
              text: `Проанализируй фото товара для маркетплейса.

Верни строго JSON:
{
  "quality_score": число 0-100,
  "ctr_score": число 0-100,
  "design_score": число 0-100,
  "analysis": "подробный анализ изображения",
  "recommendations": "что улучшить списком",
  "infographic_ideas": "идеи для инфографики списком"
}

Оцени:
- чёткость товара
- фон
- композицию
- доверие
- кликабельность
- пригодность для первого фото
- что добавить на инфографику`
            },
            {
              type: "input_image",
              image_url: `data:${mimeType};base64,${base64}`
            }
          ]
        }
      ]
    })

    const text = response.output_text || ""
    const parsed = extractJson(text)

    if (parsed) {
      return Response.json({
        quality_score: Number(parsed.quality_score) || 0,
        ctr_score: Number(parsed.ctr_score) || 0,
        design_score: Number(parsed.design_score) || 0,
        analysis: parsed.analysis || text,
        recommendations: parsed.recommendations || "",
        infographic_ideas: parsed.infographic_ideas || ""
      })
    }

    return Response.json({
      quality_score: 75,
      ctr_score: 72,
      design_score: 70,
      analysis: text || "AI не вернул анализ.",
      recommendations: "Улучшите фон, сделайте товар крупнее, добавьте понятные преимущества.",
      infographic_ideas: "Добавить 3-5 преимуществ, размеры, материал, сценарии использования."
    })
  } catch (error) {
    return Response.json(
      { error: error?.message || "Ошибка AI фото-анализа." },
      { status: 500 }
    )
  }
}
