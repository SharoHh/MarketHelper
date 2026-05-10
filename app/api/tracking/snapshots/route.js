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

    const { product_id } = await request.json()

    const { data, error } = await supabase
      .from("scraper_snapshots")
      .select("*")
      .eq("product_id", product_id)
      .order("created_at", { ascending: false })
      .limit(20)

    if (error) throw error

    return Response.json({ snapshots: data || [] })
  } catch (error) {
    return Response.json(
      { error: error?.message || "Ошибка snapshots API." },
      { status: 500 }
    )
  }
}
