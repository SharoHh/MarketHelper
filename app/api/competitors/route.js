import { createClient } from "@supabase/supabase-js"
import { parseMarketplaceProduct } from "../../../lib/marketplaceParser"

function getSupabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!url || !key) {
    return null
  }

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

export async function GET(request) {
  try {
    const supabase = getSupabaseAdmin()

    if (!supabase) {
      return Response.json(
        { error: "SUPABASE_SERVICE_ROLE_KEY не задан." },
        { status: 500 }
      )
    }

    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("user_id")

    if (!userId) {
      return Response.json(
        { error: "user_id не указан." },
        { status: 400 }
      )
    }

    const { data: competitors, error } = await supabase
      .from("tracked_competitors")
      .select("*")
      .eq("user_id", userId)
      .eq("is_active", true)
      .order("created_at", { ascending: false })

    if (error) throw error

    const ids = (competitors || []).map((item) => item.id)

    let changes = []

    if (ids.length) {
      const { data: changesData } = await supabase
        .from("competitor_changes")
        .select("*")
        .in("competitor_id", ids)
        .order("created_at", { ascending: false })
        .limit(20)

      changes = changesData || []
    }

    return Response.json({
      competitors: competitors || [],
      changes
    })
  } catch (error) {
    return Response.json(
      { error: error?.message || "Ошибка загрузки конкурентов." },
      { status: 500 }
    )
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

    const { user_id, url } = await request.json()

    if (!user_id || !url) {
      return Response.json(
        { error: "user_id и url обязательны." },
        { status: 400 }
      )
    }

    const product = await parseMarketplaceProduct(url)

    const { data: competitor, error } = await supabase
      .from("tracked_competitors")
      .insert({
        user_id,
        platform: product.platform,
        product_url: url,
        product_id: String(product.product_id || ""),
        title: product.title || "Конкурент",
        image_url: product.images?.[0] || null,
        last_price: product.price,
        last_rating: product.rating,
        last_reviews_count: product.reviews_count,
        last_checked_at: new Date().toISOString()
      })
      .select("*")
      .single()

    if (error) throw error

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

    return Response.json({
      competitor,
      product
    })
  } catch (error) {
    return Response.json(
      { error: error?.message || "Ошибка добавления конкурента." },
      { status: 500 }
    )
  }
}
