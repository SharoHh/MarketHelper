import { createClient } from "@supabase/supabase-js"

const PLAN_LIMITS = {
  free: {
    TEXT_AI: 10,
    IMAGE_AI: 0,
    AUTOPILOT: 0,
    SELLER_SCORE: 3
  },
  starter: {
    TEXT_AI: 100,
    IMAGE_AI: 10,
    AUTOPILOT: 0,
    SELLER_SCORE: 20
  },
  pro: {
    TEXT_AI: 500,
    IMAGE_AI: 100,
    AUTOPILOT: 10,
    SELLER_SCORE: 100
  },
  team: {
    TEXT_AI: 3000,
    IMAGE_AI: 500,
    AUTOPILOT: 100,
    SELLER_SCORE: 500
  }
}

const RATE_LIMITS = new Map()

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

function getMonthStartIso() {
  const now = new Date()
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)).toISOString()
}

export function checkRateLimit(key, limit = 20, windowMs = 60_000) {
  const now = Date.now()
  const bucket = RATE_LIMITS.get(key) || []

  const fresh = bucket.filter((timestamp) => now - timestamp < windowMs)

  if (fresh.length >= limit) {
    RATE_LIMITS.set(key, fresh)
    return {
      allowed: false,
      message: "Слишком много запросов. Попробуйте чуть позже."
    }
  }

  fresh.push(now)
  RATE_LIMITS.set(key, fresh)

  return {
    allowed: true
  }
}

export async function getUserPlan(userId) {
  if (!userId) return "free"

  const supabase = getSupabaseAdmin()

  if (!supabase) {
    return "free"
  }

  const { data } = await supabase
    .from("profiles")
    .select("plan")
    .eq("id", userId)
    .maybeSingle()

  return data?.plan || "free"
}

export async function getMonthlyUsage(userId) {
  if (!userId) {
    return {
      TEXT_AI: 0,
      IMAGE_AI: 0,
      AUTOPILOT: 0,
      SELLER_SCORE: 0
    }
  }

  const supabase = getSupabaseAdmin()

  if (!supabase) {
    return {
      TEXT_AI: 0,
      IMAGE_AI: 0,
      AUTOPILOT: 0,
      SELLER_SCORE: 0
    }
  }

  const { data, error } = await supabase
    .from("ai_usage")
    .select("action_type, action_cost")
    .eq("user_id", userId)
    .gte("created_at", getMonthStartIso())

  if (error) {
    return {
      TEXT_AI: 0,
      IMAGE_AI: 0,
      AUTOPILOT: 0,
      SELLER_SCORE: 0
    }
  }

  return (data || []).reduce((acc, item) => {
    const key = item.action_type || "TEXT_AI"
    acc[key] = (acc[key] || 0) + (item.action_cost || 1)
    return acc
  }, {
    TEXT_AI: 0,
    IMAGE_AI: 0,
    AUTOPILOT: 0,
    SELLER_SCORE: 0
  })
}

export async function canUseFeature({ userId, feature, cost = 1 }) {
  if (!userId) {
    return {
      allowed: false,
      status: 401,
      message: "Войдите в аккаунт, чтобы использовать AI функции."
    }
  }

  const plan = await getUserPlan(userId)
  const limits = PLAN_LIMITS[plan] || PLAN_LIMITS.free
  const usage = await getMonthlyUsage(userId)

  const used = usage[feature] || 0
  const limit = limits[feature] ?? 0

  if (used + cost > limit) {
    return {
      allowed: false,
      status: 403,
      plan,
      used,
      limit,
      message:
        limit === 0
          ? "Эта функция недоступна на вашем тарифе. Обновите тариф."
          : `Лимит исчерпан: ${used}/${limit}. Обновите тариф или дождитесь нового периода.`
    }
  }

  return {
    allowed: true,
    status: 200,
    plan,
    used,
    limit
  }
}

export async function logUsage({ userId, type, cost = 1, metadata = {} }) {
  if (!userId) return

  const supabase = getSupabaseAdmin()

  if (!supabase) return

  await supabase
    .from("ai_usage")
    .insert({
      user_id: userId,
      action_type: type,
      action_cost: cost,
      metadata
    })
}

export async function guardAiRequest({
  request,
  userId,
  feature,
  cost = 1,
  rateLimitKey = "ai",
  rateLimit = 20
}) {
  const ip =
    request.headers.get("x-forwarded-for") ||
    request.headers.get("x-real-ip") ||
    "local"

  const rate = checkRateLimit(`${rateLimitKey}:${userId || ip}`, rateLimit)

  if (!rate.allowed) {
    return {
      allowed: false,
      response: Response.json(
        { error: rate.message },
        { status: 429 }
      )
    }
  }

  const access = await canUseFeature({
    userId,
    feature,
    cost
  })

  if (!access.allowed) {
    return {
      allowed: false,
      response: Response.json(
        {
          error: access.message,
          plan: access.plan,
          used: access.used,
          limit: access.limit
        },
        { status: access.status || 403 }
      )
    }
  }

  return {
    allowed: true,
    access
  }
}

export { PLAN_LIMITS }
