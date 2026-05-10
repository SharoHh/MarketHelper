import { guardAiRequest, logUsage } from "../../../lib/usageGuard"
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
      return Response.json({ error: "OPENAI_API_KEY не задан." }, { status: 500 })
    }

    const formData = await request.formData()
    const userId = formData.get("user_id")

    const guard = await guardAiRequest({
      request,
      userId,
      feature: "TEXT_AI",
      cost: 1,
      rateLimitKey: "TEXT_AI",
      rateLimit: 15
    })

    if (!guard.allowed) {
      return guard.response
    }


    const image = formData.get("image")
    const platform = formData.get("platform") || "wb"
    const style = formData.get("style") || "clean"

    if (!image) {
      return Response.json({ error: "Фото не загружено." }, { status: 400 })
    }

    const bytes = await image.arrayBuffer()
    const buffer = Buffer.from(bytes)
    const base64 = buffer.toString("base64")
    const mimeType = image.type || "image/jpeg"
    const marketplace = platform === "ozon" ? "Ozon" : "Wildberries"

    const styleMap = {
      clean: "чистый минималистичный стиль: светлый фон, аккуратные плашки, премиальный вид",
      premium: "премиальный стиль: дорогой визуал, крупный товар, мягкие тени, лаконичные тексты",
      bright: "яркий продающий стиль: контрастные плашки, заметные преимущества, высокая кликабельность"
    }

    const response = await client.responses.create({
      model: "gpt-5.2",
      instructions: "Ты арт-директор и маркетолог по инфографике для карточек Wildberries и Ozon. Анализируй товар на фото и создавай концепцию продающей инфографики. Верни строго JSON без markdown.",
      input: [
        {
          role: "user",
          content: [
            {
              type: "input_text",
              text: `Создай концепцию инфографики для карточки товара на ${marketplace}.

Стиль: ${styleMap[style] || styleMap.clean}

Верни строго JSON:
{
  "main_headline": "главный заголовок для первого слайда",
  "slides": "структура 5-7 слайдов инфографики списком",
  "copy_blocks": "короткие тексты и УТП для плашек списком",
  "visual_layout": "описание композиции: где товар, где текст, какие элементы добавить",
  "design_prompt": "готовый промпт для генерации дизайна инфографики"
}

Правила:
- не выдумывай бренд, если его не видно
- если материал/размер неизвестен, пиши 'уточните'
- делай тексты короткими, понятными и продающими
- учитывай, что инфографика должна быть читабельна на смартфоне`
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
        main_headline: parsed.main_headline || "",
        slides: parsed.slides || "",
        copy_blocks: parsed.copy_blocks || "",
        visual_layout: parsed.visual_layout || "",
        design_prompt: parsed.design_prompt || ""
      })
    }

    return Response.json({
      main_headline: "Главное преимущество товара",
      slides: text || "ИИ не вернул корректный JSON. Попробуйте другое фото.",
      copy_blocks: "• Короткое УТП\\n• Преимущество 1\\n• Преимущество 2\\n• Сценарий использования",
      visual_layout: "Товар крупно по центру, преимущества вокруг на контрастных плашках, светлый фон.",
      design_prompt: "Создай современную инфографику для маркетплейса: товар крупно в центре, светлый фон, аккуратные плашки преимуществ, читабельный русский текст, clean ecommerce design."
    })
  } catch (error) {
    return Response.json({ error: error?.message || "Ошибка генерации инфографики." }, { status: 500 })
  }
}
