import { createClient } from "@supabase/supabase-js"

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

    const { error } = await supabase
      .from("tracked_competitors")
      .update({ is_active: false })
      .eq("id", competitor_id)
      .eq("user_id", user_id)

    if (error) throw error

    return Response.json({ ok: true })
  } catch (error) {
    return Response.json(
      { error: error?.message || "Ошибка удаления конкурента." },
      { status: 500 }
    )
  }
}
