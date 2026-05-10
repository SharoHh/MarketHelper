import { guardAiRequest, logUsage } from "../../../lib/usageGuard"
import OpenAI from "openai"

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "sk-missing"
})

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
      feature: "IMAGE_AI",
      cost: 1,
      rateLimitKey: "IMAGE_AI",
      rateLimit: 8
    })

    if (!guard.allowed) {
      return guard.response
    }


    const image = formData.get("image")

    if (!image) {
      return Response.json({ error: "Фото товара не загружено." }, { status: 400 })
    }

    const prompt = `
Create a clean product cutout on a plain white background.
Keep only the product from the uploaded image.
Remove distracting background elements.
Create a professional ecommerce product photo suitable for marketplace infographic.
Do not add brand names or text.
`

    const result = await openai.images.generate({
      model: "gpt-image-1",
      prompt,
      size: "1536x1536",
      quality: "high",
      n: 1
    })

    const imageBase64 = result.data?.[0]?.b64_json

    if (!imageBase64) {
      return Response.json({ error: "OpenAI не вернул изображение." }, { status: 500 })
    }

    return Response.json({ image: imageBase64 })
  } catch (error) {
    return Response.json(
      { error: error?.message || "Ошибка подготовки изображения без фона." },
      { status: 500 }
    )
  }
}
