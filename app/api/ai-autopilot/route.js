import { parseMarketplaceProduct, normalizeProductForAi } from "../../../lib/marketplaceParser"
import { guardAiRequest, logUsage } from "../../../lib/usageGuard"
import OpenAI from "openai"

const openai = new OpenAI({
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

async function generateImage(prompt) {
  const result = await openai.images.generate({
    model: "gpt-image-1",
    prompt,
    size: "1536x1536",
    quality: "high",
    n: 1
  })

  const imageBase64 = result.data?.[0]?.b64_json
  return imageBase64 ? `data:image/png;base64,${imageBase64}` : ""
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
    const userId = formData.get("user_id")

    const guard = await guardAiRequest({
      request,
      userId,
      feature: "AUTOPILOT",
      cost: 1,
      rateLimitKey: "AUTOPILOT",
      rateLimit: 5
    })

    if (!guard.allowed) {
      return guard.response
    }


    const url = formData.get("url") || ""
    const platform = formData.get("platform") || "wb"
    const style = formData.get("style") || "clean"
    const image = formData.get("image")

    const marketplace = platform === "ozon" ? "Ozon" : "Wildberries"

    let parsedProductData = null

    if (url) {
      try {
        parsedProductData = await parseMarketplaceProduct(url)
      } catch {
        parsedProductData = null
      }
    }

    const styleMap = {
      clean: "clean minimal ecommerce infographic, white background, neat benefit blocks, premium marketplace design",
      premium: "premium luxury ecommerce infographic, elegant shadows, expensive product feel, refined typography",
      bright: "bright high-CTR marketplace infographic, colorful blocks, bold typography, attention grabbing design"
    }

    const imageContext = image
      ? "Пользователь также загрузил фото товара. Учитывай, что креативы должны быть построены вокруг этого товара."
      : "Фото товара не загружено. Оценивай по ссылке и создавай универсальные рекомендации."

    const response = await openai.responses.create({
      model: "gpt-5.2",
      instructions:
        "Ты AI Autopilot для продавцов маркетплейсов WB/Ozon: SEO-специалист, маркетолог, дизайнер инфографики и аналитик карточек. Верни строго JSON без markdown.",
      input: `
Создай готовый AI-проект для карточки товара.

Площадка: ${marketplace}
Ссылка: ${url || "нет ссылки"}
Реальные данные карточки:
${JSON.stringify(parsedProductData ? normalizeProductForAi(parsedProductData) : {}, null, 2)}
Стиль креативов: ${style}
${imageContext}

Верни строго JSON:
{
  "title": "SEO title для карточки",
  "description": "продающее SEO описание",
  "seo_keywords": "ключевые слова через запятую",
  "seller_score": {
    "overall": 84,
    "ctr": 78,
    "seo": 91,
    "photo": 76,
    "trust": 82
  },
  "infographic_concept": "концепция инфографики и структура слайдов",
  "recommendations": "конкретные рекомендации по улучшению карточки"
}

Правила:
- оценки 0-100
- текст на русском
- не выдумывай бренд
- если данных не хватает, пиши осторожно
- рекомендации должны быть конкретными и практичными
- оптимизируй под мобильную читаемость и CTR
`
    })

    const text = response.output_text || ""
    const parsed = extractJson(text) || {
      title: "SEO название товара",
      description: text || "AI Autopilot подготовил проект, но не вернул JSON.",
      seo_keywords: "товар, маркетплейс, купить, Wildberries, Ozon",
      seller_score: {
        overall: 78,
        ctr: 75,
        seo: 82,
        photo: 70,
        trust: 80
      },
      infographic_concept:
        "Первый слайд: главный оффер. Второй: преимущества. Третий: материалы и качество. Четвёртый: сценарии использования. Пятый: доверие и комплектация.",
      recommendations:
        "Усилить первое фото, добавить инфографику с преимуществами, улучшить SEO title и сделать описание более конкретным."
    }

    let infographicImage = ""
    let slides = []

    try {
      infographicImage = await generateImage(`
Create one professional Russian marketplace infographic for ${marketplace}.
Style: ${styleMap[style] || styleMap.clean}
Use concept: ${parsed.infographic_concept}
Use short Russian text, readable on mobile, no fake brand names, premium ecommerce product card.
`)
    } catch {
      infographicImage = ""
    }

    const slidePrompts = [
      "cover slide with main benefit and strong headline",
      "benefits slide with 3-4 callouts",
      "quality/materials slide",
      "usage scenario slide",
      "final purchase motivation slide"
    ]

    for (const slidePrompt of slidePrompts) {
      try {
        const slide = await generateImage(`
Create Russian marketplace infographic slide for ${marketplace}.
Slide goal: ${slidePrompt}
Style: ${styleMap[style] || styleMap.clean}
Project title: ${parsed.title}
Concept: ${parsed.infographic_concept}
Square 1:1, mobile-readable text, polished ecommerce visual, no fake brand names.
`)
        if (slide) slides.push(slide)
      } catch {
        // continue
      }
    }
    await logUsage({ userId, type: "AUTOPILOT", cost: 1 })

    return Response.json({
      title: parsed.title || "",
      description: parsed.description || "",
      seo_keywords: parsed.seo_keywords || "",
      seller_score: parsed.seller_score || {},
      infographic_concept: parsed.infographic_concept || "",
      recommendations: parsed.recommendations || "",
      infographic_image: infographicImage,
      slides
    })
  } catch (error) {
    return Response.json(
      { error: error?.message || "Ошибка AI Autopilot." },
      { status: 500 }
    )
  }
}
