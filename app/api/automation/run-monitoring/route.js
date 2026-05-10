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

function detectChanges(oldSnapshot, product) {
  const changes = []

  if (!oldSnapshot) return changes

  if (oldSnapshot.price && product.price && Number(oldSnapshot.price) !== Number(product.price)) {
    const oldPrice = Number(oldSnapshot.price)
    const newPrice = Number(product.price)
    const diff = newPrice - oldPrice
    const percent = oldPrice ? Math.round((diff / oldPrice) * 100) : 0

    changes.push({
      type: diff < 0 ? "PRICE_DROP" : "PRICE_UP",
      severity: Math.abs(percent) >= 15 ? "critical" : "warning",
      title: diff < 0 ? "Конкурент снизил цену" : "Конкурент поднял цену",
      message: diff < 0
        ? `Цена снизилась с ${oldPrice} ₽ до ${newPrice} ₽ (${Math.abs(percent)}%).`
        : `Цена выросла с ${oldPrice} ₽ до ${newPrice} ₽ (${Math.abs(percent)}%).`,
      old_value: String(oldPrice),
      new_value: String(newPrice)
    })
  }

  if (oldSnapshot.rating && product.rating && Number(oldSnapshot.rating) !== Number(product.rating)) {
    changes.push({
      type: "RATING_CHANGE",
      severity: "info",
      title: "Изменился рейтинг конкурента",
      message: `Рейтинг изменился с ${oldSnapshot.rating} до ${product.rating}.`,
      old_value: String(oldSnapshot.rating),
      new_value: String(product.rating)
    })
  }

  if (
    oldSnapshot.reviews_count !== null &&
    oldSnapshot.reviews_count !== undefined &&
    product.reviews_count !== null &&
    product.reviews_count !== undefined &&
    Number(oldSnapshot.reviews_count) !== Number(product.reviews_count)
  ) {
    const diff = Number(product.reviews_count) - Number(oldSnapshot.reviews_count)
    changes.push({
      type: "REVIEWS_CHANGE",
      severity: diff >= 20 ? "warning" : "info",
      title: "Изменилось количество отзывов",
      message: `Отзывы изменились с ${oldSnapshot.reviews_count} до ${product.reviews_count}.`,
      old_value: String(oldSnapshot.reviews_count),
      new_value: String(product.reviews_count)
    })
  }

  if (oldSnapshot.title && product.title && oldSnapshot.title !== product.title) {
    changes.push({
      type: "SEO_CHANGE",
      severity: "warning",
      title: "Конкурент изменил название",
      message: "Конкурент обновил title карточки. Возможно, он тестирует SEO.",
      old_value: oldSnapshot.title,
      new_value: product.title
    })
  }

  if (oldSnapshot.image_url && product.images?.[0] && oldSnapshot.image_url !== product.images[0]) {
    changes.push({
      type: "IMAGE_CHANGE",
      severity: "warning",
      title: "Конкурент обновил первое фото",
      message: "Обновилось главное фото товара. Это может повлиять на CTR.",
      old_value: oldSnapshot.image_url,
      new_value: product.images[0]
    })
  }

  return changes
}

async function createAiRecommendation(change, competitor, product) {
  if (!process.env.OPENAI_API_KEY) {
    return change.message
  }

  try {
    const response = await openai.responses.create({
      model: "gpt-5.2",
      input: `Ты AI-аналитик маркетплейсов WB/Ozon.

Конкурент:
${competitor.title}

Изменение:
${JSON.stringify(change, null, 2)}

Новые данные карточки:
${JSON.stringify({
  title: product.title,
  price: product.price,
  rating: product.rating,
  reviews_count: product.reviews_count
}, null, 2)}

Напиши короткую рекомендацию продавцу на русском:
- что произошло
- почему это важно
- что сделать

Без markdown, 2-3 предложения.`
    })

    return response.output_text || change.message
  } catch {
    return change.message
  }
}

async function processCompetitor(supabase, competitor) {
  const { data: lastSnapshot } = await supabase
    .from("competitor_snapshots")
    .select("*")
    .eq("competitor_id", competitor.id)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle()

  const product = await parseMarketplaceProduct(competitor.product_url)
  const changes = detectChanges(lastSnapshot, product)

  await supabase
    .from("competitor_snapshots")
    .insert({
      competitor_id: competitor.id,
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
    .eq("id", competitor.id)

  for (const change of changes) {
    const aiMessage = await createAiRecommendation(change, competitor, product)

    await supabase
      .from("competitor_changes")
      .insert({
        competitor_id: competitor.id,
        change_type: change.type,
        summary: aiMessage,
        old_value: change.old_value,
        new_value: change.new_value
      })

    await supabase
      .from("alerts")
      .insert({
        user_id: competitor.user_id,
        type: change.type,
        title: change.title,
        message: aiMessage,
        severity: change.severity || "info",
        metadata: {
          competitor_id: competitor.id,
          product_url: competitor.product_url,
          old_value: change.old_value,
          new_value: change.new_value
        }
      })
  }

  return {
    competitor_id: competitor.id,
    changes_count: changes.length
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

    const authHeader = request.headers.get("authorization")
    const cronSecret = process.env.CRON_SECRET

    if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
      return Response.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    const body = await request.json().catch(() => ({}))
    const userId = body.user_id || null

    let query = supabase
      .from("tracked_competitors")
      .select("*")
      .eq("is_active", true)
      .limit(100)

    if (userId) {
      query = query.eq("user_id", userId)
    }

    const { data: competitors, error } = await query

    if (error) throw error

    const results = []

    for (const competitor of competitors || []) {
      try {
        const result = await processCompetitor(supabase, competitor)
        results.push(result)
      } catch (error) {
        results.push({
          competitor_id: competitor.id,
          error: error?.message || "Ошибка проверки"
        })
      }
    }

    return Response.json({
      checked: competitors?.length || 0,
      results
    })
  } catch (error) {
    return Response.json(
      { error: error?.message || "Ошибка automation monitoring." },
      { status: 500 }
    )
  }
}
