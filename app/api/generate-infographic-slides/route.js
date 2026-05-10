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
      cost: 5,
      rateLimitKey: "IMAGE_AI",
      rateLimit: 3
    })

    if (!guard.allowed) {
      return guard.response
    }


    const image = formData.get("image")
    const platform = formData.get("platform") || "wb"
    const style = formData.get("style") || "clean"
    const designPrompt = formData.get("design_prompt") || ""
    const slidesCount = Math.min(Number(formData.get("slides_count") || 5), 7)

    if (!image) {
      return Response.json({ error: "Фото товара не загружено." }, { status: 400 })
    }

    const marketplace = platform === "ozon" ? "Ozon" : "Wildberries"

    const styleMap = {
      clean: "clean minimal ecommerce design, white background, premium marketplace layout, neat purple accents",
      premium: "premium luxury marketplace design, elegant shadows, refined typography, expensive product feel",
      bright: "bright high-CTR marketplace design, bold blocks, colorful callouts, attention grabbing composition"
    }

    const slideThemes = [
      "first cover slide with main product benefit and strong headline",
      "benefits slide with 3-4 visual callouts",
      "materials and quality slide with premium trust cues",
      "usage scenario slide showing how customer uses the product",
      "comparison or why choose this product slide",
      "details and characteristics slide",
      "final purchase motivation slide"
    ]

    const images = []

    for (let i = 0; i < slidesCount; i++) {
      const prompt = `
Create slide ${i + 1} of a Russian marketplace infographic pack for ${marketplace}.

Slide goal: ${slideThemes[i] || slideThemes[0]}

Use uploaded product photo as product reference.

Style:
${styleMap[style] || styleMap.clean}

Marketing concept:
${designPrompt || "Create a high-converting ecommerce infographic with short Russian text, benefit blocks, and mobile-readable typography."}

Requirements:
- square 1:1 PNG marketplace slide
- product visually central or clearly visible
- Russian text labels, short and readable
- no fake brand names
- no medical/legal claims
- clean commercial WB/Ozon aesthetic
- realistic shadows
- polished SaaS ecommerce creative
- make this slide visually different from other slides
`

      const result = await openai.images.generate({
        model: "gpt-image-1",
        prompt,
        size: "1536x1536",
        quality: "high",
        n: 1
      })

      const imageBase64 = result.data?.[0]?.b64_json
      if (imageBase64) {
        images.push(`data:image/png;base64,${imageBase64}`)
      }
    }

    return Response.json({ images })
  } catch (error) {
    return Response.json(
      { error: error?.message || "Ошибка генерации слайдов." },
      { status: 500 }
    )
  }
}
