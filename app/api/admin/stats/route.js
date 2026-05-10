import { createClient } from "@supabase/supabase-js"

function getAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!url || !serviceKey) return null
  return createClient(url, serviceKey)
}

export async function GET() {
  const supabase = getAdminClient()

  if (!supabase) {
    return Response.json({
      users: "N/A",
      payments: "N/A",
      ai_requests: "N/A",
      tracked_products: "N/A",
      note: "SUPABASE_SERVICE_ROLE_KEY не задан."
    })
  }

  const [payments, usage, tracked] = await Promise.all([
    supabase.from("payments").select("id", { count: "exact", head: true }),
    supabase.from("usage_limits").select("ai_requests"),
    supabase.from("tracked_products").select("id", { count: "exact", head: true })
  ])

  const totalAi = (usage.data || []).reduce((sum, row) => sum + (row.ai_requests || 0), 0)

  return Response.json({
    users: "проверьте в панели Supabase Auth",
    payments: payments.count || 0,
    ai_requests: totalAi,
    tracked_products: tracked.count || 0
  })
}
