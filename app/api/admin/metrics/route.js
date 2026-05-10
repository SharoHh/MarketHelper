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

async function safeCount(supabase, table) {
  try {
    const { count } = await supabase
      .from(table)
      .select("*", { count: "exact", head: true })

    return count || 0
  } catch {
    return 0
  }
}

export async function GET(request) {
  try {
    const secret = request.headers.get("x-admin-secret")

    if (process.env.ADMIN_SECRET && secret !== process.env.ADMIN_SECRET) {
      return Response.json(
        { error: "Нет доступа. Проверьте ADMIN_SECRET." },
        { status: 401 }
      )
    }

    const supabase = getSupabaseAdmin()

    if (!supabase) {
      return Response.json(
        { error: "SUPABASE_SERVICE_ROLE_KEY не задан." },
        { status: 500 }
      )
    }

    const [
      profiles,
      projects,
      aiUsage,
      alerts,
      competitors,
      snapshots,
      errors,
      payments
    ] = await Promise.all([
      safeCount(supabase, "profiles"),
      safeCount(supabase, "projects"),
      safeCount(supabase, "ai_usage"),
      safeCount(supabase, "alerts"),
      safeCount(supabase, "tracked_competitors"),
      safeCount(supabase, "marketplace_snapshots"),
      safeCount(supabase, "error_logs"),
      safeCount(supabase, "payments")
    ])

    const { data: recentErrors } = await supabase
      .from("error_logs")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(10)

    const { data: recentUsage } = await supabase
      .from("ai_usage")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(20)

    const { data: recentPayments } = await supabase
      .from("payments")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(10)

    const { data: planRows } = await supabase
      .from("profiles")
      .select("plan")

    const plans = (planRows || []).reduce((acc, row) => {
      const plan = row.plan || "free"
      acc[plan] = (acc[plan] || 0) + 1
      return acc
    }, {})

    return Response.json({
      metrics: {
        users: profiles,
        projects,
        aiUsage,
        alerts,
        competitors,
        snapshots,
        errors,
        payments
      },
      plans,
      recentErrors: recentErrors || [],
      recentUsage: recentUsage || [],
      recentPayments: recentPayments || []
    })
  } catch (error) {
    return Response.json(
      { error: error?.message || "Ошибка admin metrics." },
      { status: 500 }
    )
  }
}
