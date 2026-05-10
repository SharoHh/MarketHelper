import { createClient } from "@supabase/supabase-js"

function getAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!url || !serviceKey) return null
  return createClient(url, serviceKey)
}

export async function POST(request) {
  try {
    const supabase = getAdminClient()

    if (!supabase) {
      return Response.json(
        { error: "SUPABASE_SERVICE_ROLE_KEY не задан." },
        { status: 500 }
      )
    }

    const { user_id, url, platform, title } = await request.json()

    if (!user_id || !url) {
      return Response.json(
        { error: "user_id и url обязательны." },
        { status: 400 }
      )
    }

    const { data, error } = await supabase
      .from("tracked_products")
      .insert({
        user_id,
        url,
        platform: platform || "unknown",
        title: title || url
      })
      .select()
      .single()

    if (error) throw error

    return Response.json({ product: data })
  } catch (error) {
    return Response.json(
      { error: error?.message || "Ошибка tracking API." },
      { status: 500 }
    )
  }
}

export async function GET() {
  return Response.json({
    message: "Use POST with user_id, url, platform, title to track a product."
  })
}
