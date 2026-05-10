import { guardAiRequest, logUsage } from "../../../lib/usageGuard"
import OpenAI from "openai"

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "sk-missing"
})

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
      feature: "IMAGE_AI",
      cost: 1,
      rateLimitKey: "IMAGE_AI",
      rateLimit: 8
    })

    if (!guard.allowed) {
      return guard.response
    }


    const image = formData.get("image")
    const style = formData.get("style") || "clean"
    const platform = formData.get("platform") || "wb"
    const designPrompt = formData.get("design_prompt") || ""

    if (!image) {
      return Response.json(
        { error: "Фото товара не загружено." },
        { status: 400 }
      )
    }

    const marketplace = platform === "ozon" ? "Ozon" : "Wildberries"

    const styleMap = {
      clean:
        "clean minimal ecommerce infographic, white background, soft shadows, premium marketplace card, neat purple accents, highly readable layout",
      premium:
        "premium ecommerce infographic, elegant design, luxury shadows, clean background, expensive product showcase, refined typography",
      bright:
        "bright marketplace infographic, colorful benefit blocks, high contrast, attention grabbing, bold ecommerce design, high CTR"
    }

    const prompt = `
Create a professional Russian marketplace product infographic for ${marketplace}.

Use the uploaded product photo as product reference.

Style:
${styleMap[style] || styleMap.clean}

Design concept from marketer:
${designPrompt || "Create a high-converting product infographic with benefit blocks, clean composition and mobile-readable text."}

Requirements:
- square 1:1 marketplace infographic
- product should be visually central
- clean ecommerce composition
- add benefit blocks and visual callouts
- use short Russian text labels
- text must be large and readable on mobile
- no fake brand names
- no medical/legal claims
- realistic shadows
- polished commercial WB/Ozon card aesthetic
- premium SaaS marketplace creative quality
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
      return Response.json(
        { error: "OpenAI не вернул изображение." },
        { status: 500 }
      )
    }
    await logUsage({ userId, type: "IMAGE_AI", cost: 1 })

    return Response.json({ image: imageBase64 })
  } catch (error) {
    return Response.json(
      { error: error?.message || "Ошибка генерации PNG-инфографики." },
      { status: 500 }
    )
  }
}
