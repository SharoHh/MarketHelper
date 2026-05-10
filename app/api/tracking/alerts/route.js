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

    const { user_id, product_id, type, message } = await request.json()

    const { data, error } = await supabase
      .from("tracking_alerts")
      .insert({
        user_id,
        product_id,
        type: type || "info",
        message: message || "Новый alert"
      })
      .select()
      .single()

    if (error) throw error

    return Response.json({ alert: data })
  } catch (error) {
    return Response.json(
      { error: error?.message || "Ошибка alerts API." },
      { status: 500 }
    )
  }
}
