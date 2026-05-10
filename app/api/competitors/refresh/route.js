import { createClient } from "@supabase/supabase-js"
import OpenAI from "openai"
import { parseMarketplaceProduct } from "../../../../lib/marketplaceParser"

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "sk-missing"
})

function getSupabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!url || !key) return null

  return createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false
    }
  })
}

function detectChange(oldSnapshot, newProduct) {
  const changes = []

  if (!oldSnapshot) return changes

  if (oldSnapshot.price && newProduct.price && Number(oldSnapshot.price) !== Number(newProduct.price)) {
    const diff = Number(newProduct.price) - Number(oldSnapshot.price)
    changes.push({
      type: diff < 0 ? "price_drop" : "price_up",
      summary: diff < 0
        ? `Цена снизилась с ${oldSnapshot.price} ₽ до ${newProduct.price} ₽`
        : `Цена выросла с ${oldSnapshot.price} ₽ до ${newProduct.price} ₽`,
      old_value: String(oldSnapshot.price),
      new_value: String(newProduct.price)
    })
  }

  if (oldSnapshot.rating && newProduct.rating && Number(oldSnapshot.rating) !== Number(newProduct.rating)) {
    changes.push({
      type: "rating_change",
      summary: `Рейтинг изменился с ${oldSnapshot.rating} до ${newProduct.rating}`,
      old_value: String(oldSnapshot.rating),
      new_value: String(newProduct.rating)
    })
  }

  if (
    oldSnapshot.reviews_count !== null &&
    oldSnapshot.reviews_count !== undefined &&
    newProduct.reviews_count !== null &&
    newProduct.reviews_count !== undefined &&
    Number(oldSnapshot.reviews_count) !== Number(newProduct.reviews_count)
  ) {
    changes.push({
      type: "reviews_change",
      summary: `Отзывы изменились с ${oldSnapshot.reviews_count} до ${newProduct.reviews_count}`,
      old_value: String(oldSnapshot.reviews_count),
      new_value: String(newProduct.reviews_count)
    })
  }

  if (oldSnapshot.title && newProduct.title && oldSnapshot.title !== newProduct.title) {
    changes.push({
      type: "title_change",
      summary: "Конкурент изменил название карточки",
      old_value: oldSnapshot.title,
      new_value: newProduct.title
    })
  }

  if (oldSnapshot.image_url && newProduct.images?.[0] && oldSnapshot.image_url !== newProduct.images[0]) {
    changes.push({
      type: "image_change",
      summary: "Конкурент обновил первое фото товара",
      old_value: oldSnapshot.image_url,
      new_value: newProduct.images[0]
    })
  }

  return changes
}

async function createAiSummary(changes, oldSnapshot, newProduct) {
  if (!process.env.OPENAI_API_KEY || !changes.length) {
    return changes
  }

  try {
    const response = await openai.responses.create({
      model: "gpt-5.2",
      input: `Ты AI-аналитик конкурентов WB/Ozon.

Сравни изменения конкурента и дай короткие рекомендации продавцу.

Старый snapshot:
${JSON.stringify(oldSnapshot, null, 2)}

Новый snapshot:
${JSON.stringify(newProduct, null, 2)}

Изменения:
${JSON.stringify(changes, null, 2)}

Верни JSON:
{
  "summary": "короткий общий вывод",
  "recommendation": "что сделать продавцу"
}`
    })

    return changes.map((change) => ({
      ...change,
      ai_summary: response.output_text || ""
    }))
  } catch {
    return changes
  }
}

export async function POST(request) {
  try {
    const supabase = getSupabaseAdmin()

    if (!supabase) {
      return Response.json(
        { error: "SUPABASE_SERVICE_ROLE_KEY не задан." },
        { status: 500 }
      )
    }

    const { competitor_id, user_id } = await request.json()

    if (!competitor_id || !user_id) {
      return Response.json(
        { error: "competitor_id и user_id обязательны." },
        { status: 400 }
      )
    }

    const { data: competitor, error: competitorError } = await supabase
      .from("tracked_competitors")
      .select("*")
      .eq("id", competitor_id)
      .eq("user_id", user_id)
      .single()

    if (competitorError) throw competitorError

    const { data: lastSnapshot } = await supabase
      .from("competitor_snapshots")
      .select("*")
      .eq("competitor_id", competitor_id)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle()

    const product = await parseMarketplaceProduct(competitor.product_url)

    const changes = await createAiSummary(
      detectChange(lastSnapshot, product),
      lastSnapshot,
      product
    )

    await supabase
      .from("competitor_snapshots")
      .insert({
        competitor_id,
        price: product.price,
        rating: product.rating,
        reviews_count: product.reviews_count,
        title: product.title,
        image_url: product.images?.[0] || null,
        data: product
      })

    await supabase
      .from("tracked_competitors")
      .update({
        title: product.title || competitor.title,
        image_url: product.images?.[0] || competitor.image_url,
        last_price: product.price,
        last_rating: product.rating,
        last_reviews_count: product.reviews_count,
        last_checked_at: new Date().toISOString()
      })
      .eq("id", competitor_id)

    if (changes.length) {
      await supabase
        .from("competitor_changes")
        .insert(
          changes.map((change) => ({
            competitor_id,
            change_type: change.type,
            summary: change.ai_summary || change.summary,
            old_value: change.old_value,
            new_value: change.new_value
          }))
        )
    }

    return Response.json({
      product,
      changes
    })
  } catch (error) {
    return Response.json(
      { error: error?.message || "Ошибка обновления конкурента." },
      { status: 500 }
    )
  }
}
