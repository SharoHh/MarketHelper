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

    const { data, error } = await supabase
      .from("alerts")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(50)

    if (error) throw error

    const unread = (data || []).filter((alert) => !alert.is_read).length

    return Response.json({
      alerts: data || [],
      unread
    })
  } catch (error) {
    return Response.json(
      { error: error?.message || "Ошибка загрузки уведомлений." },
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

    const { user_id, alert_id, action } = await request.json()

    if (!user_id) {
      return Response.json(
        { error: "user_id не указан." },
        { status: 400 }
      )
    }

    if (action === "mark_read" && alert_id) {
      const { error } = await supabase
        .from("alerts")
        .update({ is_read: true })
        .eq("id", alert_id)
        .eq("user_id", user_id)

      if (error) throw error

      return Response.json({ ok: true })
    }

    if (action === "mark_all_read") {
      const { error } = await supabase
        .from("alerts")
        .update({ is_read: true })
        .eq("user_id", user_id)

      if (error) throw error

      return Response.json({ ok: true })
    }

    if (action === "clear") {
      const { error } = await supabase
        .from("alerts")
        .delete()
        .eq("user_id", user_id)

      if (error) throw error

      return Response.json({ ok: true })
    }

    return Response.json(
      { error: "Неизвестное действие." },
      { status: 400 }
    )
  } catch (error) {
    return Response.json(
      { error: error?.message || "Ошибка обновления уведомлений." },
      { status: 500 }
    )
  }
}
