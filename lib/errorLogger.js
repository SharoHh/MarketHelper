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

export async function logError({
  userId = null,
  type = "api_error",
  route = "",
  message = "",
  stack = "",
  severity = "warning",
  metadata = {}
}) {
  try {
    const supabase = getSupabaseAdmin()
    if (!supabase) return

    await supabase
      .from("error_logs")
      .insert({
        user_id: userId,
        type,
        route,
        message,
        stack,
        severity,
        metadata
      })
  } catch {
    // never break production flow because of logging
  }
}

export async function logAiCost({
  userId = null,
  model = "",
  feature = "",
  promptTokens = 0,
  completionTokens = 0,
  totalTokens = 0,
  estimatedCost = 0
}) {
  try {
    const supabase = getSupabaseAdmin()
    if (!supabase) return

    await supabase
      .from("ai_cost_logs")
      .insert({
        user_id: userId,
        model,
        feature,
        prompt_tokens: promptTokens,
        completion_tokens: completionTokens,
        total_tokens: totalTokens,
        estimated_cost: estimatedCost
      })
  } catch {
    // silent
  }
}
