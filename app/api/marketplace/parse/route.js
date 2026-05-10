import { createClient } from "@supabase/supabase-js"
import { parseMarketplaceProduct } from "../../../../lib/marketplaceParser"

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

export async function POST(request) {
  try {
    const { url, user_id, save_snapshot = true } = await request.json()

    if (!url) {
      return Response.json(
        { error: "Ссылка не указана." },
        { status: 400 }
      )
    }

    const product = await parseMarketplaceProduct(url)

    if (save_snapshot && user_id) {
      const supabase = getSupabaseAdmin()

      if (supabase) {
        await supabase
          .from("marketplace_snapshots")
          .insert({
            user_id,
            platform: product.platform,
            product_id: String(product.product_id || ""),
            product_url: url,
            title: product.title,
            price: product.price,
            rating: product.rating,
            reviews_count: product.reviews_count,
            image_url: product.images?.[0] || null,
            data: product
          })
      }
    }

    return Response.json(product)
  } catch (error) {
    return Response.json(
      { error: error?.message || "Ошибка парсинга карточки." },
      { status: 500 }
    )
  }
}
